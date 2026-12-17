import type { Note } from './types'
import flow from './code/rum-web-vitals.1.txt?raw'
import source from './code/rum-web-vitals.2.txt?raw'
import result from './code/rum-web-vitals.3.txt?raw'

export const rumWebVitals: Note = {
  id: 'rum-web-vitals',
  project: '안심예방접종 통합서비스',
  title: '실사용자 성능 측정(RUM) — web-vitals → GA4, 원인 요소까지 함께',
  oneLine: '로컬 Lighthouse는 통제된 실험일 뿐이라 실제 사용자 기기의 LCP · INP · CLS를 GA4에 모았다. 개선 코드보다 수집 코드를 먼저 배포해 기준값을 잡고, 나쁜 값의 원인 요소(debug_target)를 같이 보내 고칠 곳을 찾았다.',
  period: '2026.10 – 2026.11',
  problem: [
    '성능 개선 수치가 전부 로컬 Lighthouse(저속 4G · CPU 4배 감속) = 통제된 실험. 실제 사용자 폰·통신에서도 좋아졌는지 알 수 없었다.',
    '나쁜 값만 알면 못 고친다. "어느 요소가 밀렸나 · 어느 구간이 느리나"가 같이 있어야 한다.',
  ],
  options: [
    { name: '유료 RUM 도구(Datadog · Sentry Performance)', summary: '비용. 스크립트 추가. 승인 절차.' },
    { name: '이미 쓰는 GA4 + Google 공식 web-vitals', summary: '비용 0, 추가 스크립트 최소. 탐색으로 바로 집계.', chosen: true },
  ],
  steps: [
    '순서가 핵심. 개선 코드와 같이 내면 「전」 데이터가 없다 → 수집 코드만 먼저 운영 배포 → 13일 기준값 → 개선 배포 → 같은 13일 사후값.',
    'bootstrap에서 reportWebVitals() 한 줄. gtag 없으면 return(개발·로컬 no-op), web-vitals/attribution을 동적 import(첫 화면 번들 증가 0).',
    '값 설계. GA4 value는 정수 집계라 CLS는 delta × 1000, 나머지는 ms. metric_rating(good · needs-improvement · poor)을 같이 보내 평균 대신 비율로 판단.',
    '원인 정보. debug_target(원인 요소 CSS 선택자, 100자 자름) · load_state · INP 3구간(입력 대기 / 처리 / 화면 반영). 텍스트·입력값은 포함되지 않는다.',
    'GA4 맞춤 정의 8개 등록(측정기준 4 · 측정항목 4) → 탐색 자유 형식 두 장. ① 지표 × 등급 × 기기 ② debug_target × CLS poor.',
    '1차 결과에서 CLS가 그대로인 것을 보고 ②로 원인 조회 → poor의 86%가 푸터 → 다음 배포로 분리해 수정(cls-footer 노트) → 2차 측정.',
  ],
  blocks: [
    { title: '흐름 — 브라우저 → GA4 → 탐색 → 판단', lang: 'text', source: flow, note: '개발·로컬에는 gtag가 없어서 조건문 하나로 자동 no-op.' },
    { title: 'web-vitals.ts — 전체', lang: 'ts', source: source, note: '측정 코드가 측정 대상을 나쁘게 하지 않게. 동적 import, 버퍼된 값 읽기, 실패 무시.' },
    { title: '결과 — 모바일, 각 13일', lang: 'text', source: result, note: '평균은 극단값에 흔들려 good 비율을 주로 본다.' },
  ],
  points: [
    'typeof window.gtag !== "function"이면 return. GA는 운영 빌드에만 있으니 개발·로컬은 아무 일도 안 한다.',
    'import("web-vitals/attribution"). 동적 import라 첫 화면 용량 0 증가. LCP를 재는 코드가 LCP를 나쁘게 하지 않는다. LCP · CLS는 브라우저가 버퍼에 둔 값을 읽어 늦게 불러도 누락이 없다.',
    'CLS는 delta × 1000. GA4 value는 정수 집계라 소수(0.05)를 1000배.',
    'debug_target은 선택자만, 100자. 텍스트·입력값 없음 = 개인정보 0. GA4 매개변수 값 한도 100자.',
    'non_interaction: true. 성능 이벤트가 이탈률 등 행동 지표를 오염시키지 않게.',
  ],
  limits: [
    '표본이 크지 않다(사후 모바일 CLS 121건). 건수를 함께 적는다.',
    'TTFB 악화는 서버 구간이라 프론트 성과로 쓰지 않는다.',
    'GA4 탐색은 캡처 타이밍에 따라 값이 조금 달라진다. 기간 끝 다음 날 아침으로 고정했다.',
  ],
  questions: [
    { q: '왜 수집 코드를 먼저 배포했나?', a: '같이 내면 「전」이 없어 비교가 안 된다. 13일 기준값을 먼저 쌓았다.' },
    { q: '왜 CLS 수정을 바로 안 했나?', a: '1차(번들 개선) 비교 기간에 섞이면 어느 변경의 효과인지 구분할 수 없다. 다음 배포로 분리했다.' },
    { q: '평균 대신 비율을 보는 이유는?', a: '실사용 데이터는 극단값(FCP 1건이 평균을 수천 배로)이 있다. Google 등급 비율을 주 지표로 삼았다.' },
    { q: '측정 코드가 성능을 나쁘게 하지 않나?', a: '동적 import라 첫 화면 번들에 없고, 버퍼된 값을 읽으니 늦게 불러도 된다. 실패는 catch로 삼킨다.' },
  ],
  cases: ['rum'],
  related: ['cls-footer', 'usage-pipeline'],
}
