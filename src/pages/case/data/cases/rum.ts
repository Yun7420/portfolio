import type { CaseStudy } from './types'

export const rum: CaseStudy = {
  id: 'rum',
  project: '안심예방접종 통합서비스',
  title: '실사용자 성능 측정 (RUM)',
  oneLine: '실험실 숫자가 아니라 실제 사용자 폰에서 — 수집을 먼저 배포하고, 원인까지 찾아 고쳤습니다',
  period: '2026.10 — 2026.11',
  kpis: [
    { label: '모바일 CLS poor', before: '44.4%', after: '0%', delta: '121건 중 0건' },
    { label: '모바일 CLS good', before: '43.9%', after: '88.4%', delta: '+44.5%p' },
    { label: '모바일 LCP good', before: '76.7%', after: '83.1%', delta: '+6.4%p' },
    { label: '모바일 INP 평균', before: '80ms', after: '60ms', delta: '-25%' },
  ],
  problem: [
    '번들을 줄인 숫자는 모두 Lighthouse, 즉 통제된 실험실 측정이었습니다. 실제 사용자의 폰과 통신 환경에서도 좋아졌는지는 알 수 없었습니다.',
    '그리고 개선 코드와 측정 코드를 같이 배포하면 「전」 데이터가 없습니다. 비교하려면 측정이 먼저 나가 있어야 했습니다.',
  ],
  options: [
    {
      name: '유료 RUM 도구',
      summary: '전용 성능 모니터링 서비스',
      pros: ['대시보드가 바로 생김'],
      cons: ['비용', '스크립트 추가', '이미 쓰는 분석 도구와 데이터가 갈림'],
    },
    {
      name: '이미 쓰는 GA4 + 공식 web-vitals',
      summary: '수집은 라이브러리, 저장·분석은 기존 도구',
      pros: ['추가 비용 0', '동적 import로 첫 화면 용량 증가 0', '원인 요소(attribution)까지 함께 수집'],
      cons: ['보고서를 직접 구성해야 함', '표본이 크지 않음'],
      chosen: true,
    },
  ],
  flow: {
    caption: '수집 → 기준값 → 개선 → 비교 → 원인 특정 → 분리 배포 → 다시 비교. 각 구간은 13일로 맞췄습니다.',
    steps: [
      { title: '수집 코드만 먼저 배포', detail: 'LCP·INP·CLS + 원인 요소를 GA4로', tone: 'muted' },
      { title: '기준값 13일', detail: '모바일 이벤트 1,866건' },
      { title: '번들 개선 배포 → 13일', detail: 'LCP good 76.7 → 83.1%, INP 80 → 60ms', tone: 'brand' },
      { title: 'CLS는 그대로 → 원인 조사', detail: '원인 요소 집계: CLS poor의 86%가 푸터', tone: 'warn' },
      { title: '다음 배포로 분리해 수정 → 13일', detail: 'CLS poor 44.4 → 0%', tone: 'brand' },
    ],
  },
  code: {
    title: '측정 코드가 측정 대상을 나쁘게 하지 않게 (패턴 예시)',
    lang: 'ts',
    note: '실제 서비스 코드가 아니라, 같은 패턴을 설명하려고 새로 쓴 예시입니다.',
    source: `type Metric = import('web-vitals').MetricWithAttribution

export function reportWebVitals() {
  // 분석 스크립트는 운영 빌드에만 있다 → 개발·로컬에서는 아무 일도 하지 않는다
  if (typeof window.gtag !== 'function') return

  // 동적 import: 첫 화면 번들에 측정 코드가 실리지 않는다 (LCP를 재는 코드가 LCP를 늦추지 않게)
  // 브라우저가 버퍼에 남겨 둔 값까지 읽으므로 늦게 불러와도 놓치지 않는다
  void import('web-vitals/attribution').then(({ onLCP, onINP, onCLS }) => {
    const send = (m: Metric) =>
      window.gtag('event', m.name, {
        // GA4 값은 정수로 집계된다 → CLS(0.05 같은 소수)는 1000배
        value: Math.round(m.name === 'CLS' ? m.delta * 1000 : m.delta),
        metric_rating: m.rating, // good / needs-improvement / poor → 평균 대신 비율로 판단
        debug_target: targetOf(m)?.slice(0, 100), // "무엇이" 원인인지 (선택자만, 텍스트·입력값 X)
        non_interaction: true, // 행동 지표(이탈률 등)를 오염시키지 않게
      })
    onLCP(send)
    onINP(send)
    onCLS(send)
  })
}

function targetOf(m: Metric) {
  if (m.name === 'CLS') return m.attribution.largestShiftTarget
  if (m.name === 'INP') return m.attribution.interactionTarget
  if (m.name === 'LCP') return m.attribution.target
}`,
  },
  details: {
    title: 'CLS를 0으로 만든 수정 — 원인 요소 데이터로 찾은 것',
    rows: [
      ['원인', '본문이 늦게 그려지는 동안 첫 화면에 보이던 푸터가 아래로 밀려남 (CLS poor의 86%)'],
      ['고친 방법', '본문 영역에 화면 높이만큼 최소 높이를 줘, 푸터가 처음부터 첫 화면 밖에 있도록'],
      ['왜 이 방법', '화면 밖에서 일어나는 이동은 CLS에 잡히지 않음 — 본문 로딩 방식은 건드리지 않음'],
      ['주의한 점', '푸터 없는 화면은 기존 높이 유지, 감싸는 요소는 항상 두고 클래스만 바꿔 다시 마운트되지 않게'],
      ['왜 다음 배포로', '번들 개선과 같이 내면 1차 비교(LCP·INP)가 어느 쪽 효과인지 섞이기 때문'],
    ],
  },
  charts: [
    {
      kind: 'rating',
      title: '모바일 CLS 등급 분포 (각 13일)',
      rows: [
        { label: '수정 전', good: 43.9, ni: 11.7, poor: 44.4, sample: '1차 사후 구간' },
        { label: '수정 후', good: 88.4, ni: 11.6, poor: 0, sample: '모바일 CLS 121건' },
      ],
    },
    {
      kind: 'bars',
      title: '모바일 LCP good 비율 (번들 개선 전후 각 13일)',
      unit: '%',
      items: [
        { label: '기준 (1,866건)', value: 76.7, display: '76.7%', stage: 'before' },
        { label: '사후 (1,118건)', value: 83.1, display: '83.1%', stage: 'after' },
      ],
    },
  ],
  conditions: [
    'GA4에 수집한 실사용자 데이터, 모바일 기기만 집계',
    '비교 구간은 각 13일, 캡처 시점도 「구간 끝 다음 날 아침」으로 같게',
    '1차: 기준 모바일 이벤트 1,866건 / 사후 1,118건',
    '2차: 사후 모바일 CLS 121건 중 poor 0건 — 건수를 함께 적어 표본 크기를 숨기지 않음',
    'good / needs-improvement / poor 는 web-vitals(구글 기준) 등급',
  ],
  limits: [
    '표본이 크지 않아 비율과 함께 건수를 적었습니다.',
    'TTFB(서버 응답)는 프론트엔드가 바꾼 구간이 아니라 성과로 쓰지 않았습니다.',
    '평균은 극단값에 흔들려, 주로 good 비율로 판단했습니다.',
  ],
  questions: [
    {
      q: '왜 수집 코드를 먼저 배포했나요?',
      a: '개선 코드와 같이 내면 비교할 「전」 데이터가 없습니다. 수집만 먼저 내보내 13일 기준값을 만든 뒤 개선을 배포했고, 같은 길이의 구간으로 비교했습니다.',
    },
    {
      q: 'CLS를 1차 배포 때 같이 고치지 않은 이유는요?',
      a: '1차 비교(LCP·INP)가 어떤 변경의 효과인지 섞이지 않게 하려고 다음 배포로 분리했습니다. 덕분에 1차와 2차 효과를 각각 따로 말할 수 있습니다.',
    },
    {
      q: '원인 요소는 어떻게 알았나요?',
      a: 'web-vitals의 attribution 빌드가 CLS를 일으킨 요소의 선택자를 알려 줍니다. 이 값을 함께 보내 poor 이벤트만 모아 보니 86%가 같은 푸터였습니다. 텍스트나 입력값은 보내지 않았습니다.',
    },
  ],
}
