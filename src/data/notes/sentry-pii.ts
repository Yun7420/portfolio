import type { Note } from './types'
import flow from './code/sentry-pii.1.txt?raw'
import init from './code/sentry-pii.2.txt?raw'
import report from './code/sentry-pii.3.txt?raw'

export const sentryPii: Note = {
  id: 'sentry-pii',
  project: '안심예방접종 통합서비스',
  title: 'Sentry 도입 — 5xx만 보고하고, 이름이 샐 통로를 닫는다',
  oneLine: '운영 에러 모니터링 도입. 개인정보(이름)는 형식이 없어 마스킹이 불가하니 통로(콘솔·URL 쿼리·기본 PII)를 차단했고, API는 5xx만 보내 무료 플랜 안에서 알림이 묻히지 않게 했다.',
  period: '2026.06',
  problem: [
    '운영 에러를 사용자 문의로 뒤늦게 알았다. 알림 도구가 필요했다.',
    '개인정보를 다루는 서비스라 이름이 외부(Sentry)로 나가면 안 된다. 이름은 고정 형식이 없어 정규식 마스킹이 안 된다.',
    '4xx(비밀번호 틀림 같은 예상된 에러)까지 보내면 알림이 노이즈에 묻히고 무료 플랜 한도를 넘는다.',
  ],
  options: [
    { name: '전부 보내고 Sentry 대시보드에서 필터', summary: '개인정보가 이미 밖으로 나간 뒤다. 한도도 그대로 소모.' },
    { name: '보내기 전에 앱에서 거르기', summary: '값을 찾아 지우는 대신 이름이 지나갈 수 있는 통로 자체를 막는다.', chosen: true },
  ],
  steps: [
    '킬스위치. DSN 환경 변수를 비우고 재빌드하면 init 자체를 건너뛰어 완전 no-op. 코드 수정 없이 끈다.',
    '에러만. tracesSampleRate 0, 리플레이 안 씀.',
    'PII 통로 차단 3겹. sendDefaultPii false(IP·쿠키·헤더·입력값 기본 전송 안 함, 기본값이지만 명시) → beforeBreadcrumb에서 console 기록 통째로 제거 + 네트워크 기록 URL의 쿼리스트링 제거(1차) → beforeSend에서 이벤트 request.url 쿼리스트링 제거(2차) → 직접 붙이는 contexts.api.url에서도 쿼리 제거.',
    '노이즈 억제. react-query 공통 onError에서 axios 에러 + status 500 이상만 보고. 보고 코드가 예외를 던져도 API 흐름을 깨지 않게 전부 try/catch.',
    '렌더 크래시. ErrorBoundary componentDidCatch에서 컴포넌트 스택과 함께 보고. 앱 최상단 ErrorBoundary는 「다시 시도」 버튼으로 복구.',
    '검증. 실제 이슈 발생 시 담당자 메일 알림 확인. 무료 플랜 안에서 운영 중.',
  ],
  blocks: [
    { title: '흐름 — 에러 세 갈래와 전송 직전 정제', lang: 'text', source: flow, note: '같은 처리(쿼리 제거)를 breadcrumb · event · 직접 붙이는 context 세 군데에 걸었다.' },
    { title: 'sentry.ts — 초기화 전체', lang: 'ts', source: init, note: '브라우저 확장 노이즈 제외(denyUrls · ignoreErrors)는 동료가 뒤에 추가. 나머지는 본인.' },
    { title: '5xx만 보고 · ErrorBoundary · 호출 지점', lang: 'ts', source: report, note: '모니터링 코드는 어떤 경우에도 API 흐름을 깨면 안 된다. 그래서 전부 try/catch.' },
  ],
  points: [
    '이름을 "찾아서 지우는" 게 아니라 "지나갈 수 있는 길을 닫는다". 콘솔 로그, URL 쿼리, 기본 PII. 형식이 없는 값에는 이 방법뿐이다.',
    '킬스위치가 환경 변수 하나다. 장애 때 코드 수정 없이 끌 수 있어야 도입 승인을 받기 쉽다.',
    '5xx만 보내는 기준은 팀 회의에서 정했다. 4xx는 사용자 입력 실패라 알림이 아니라 UI의 몫.',
    'Sentry 미초기화면 captureException이 no-op이라 로컬·개발 서버에서 조건문 없이 같은 코드를 쓴다.',
  ],
  limits: [
    'ErrorBoundary가 렌더 크래시를 잡지만 그게 전부는 아니다. Sentry 기본 전역 핸들러(미처리 예외·unhandled rejection)도 켜져 있다. 정확히는 "API 에러는 5xx만, 그 밖엔 렌더 크래시와 미처리 예외".',
    '「입력값 차단」은 sendDefaultPii false + 리플레이 끔으로 생기는 효과다. 입력값을 따로 지우는 코드는 없다.',
    '에러 메시지·스택 안에 이름이 들어가는 경우(예: 사용자 값을 넣은 Error 메시지)는 막지 못한다. 코드 규칙(에러 메시지에 사용자 값 넣지 않기)으로 보완해야 한다.',
  ],
  questions: [
    { q: '이름은 어떻게 마스킹했나?', a: '이름은 형식이 없어 정규식으로 못 찾는다. 그래서 값을 찾아 지우는 대신 이름이 지나갈 수 있는 통로(콘솔 로그, URL 쿼리, 기본 PII)를 닫았다. 같은 처리를 breadcrumb · event · 직접 붙이는 context 세 군데에 걸었다.' },
    { q: '4xx는 왜 안 보내나?', a: '4xx는 사용자의 잘못된 입력 같은 "예상된" 실패라 알림이 오면 정작 장애(5xx)가 묻힌다. 무료 플랜 한도도 고려했다.' },
    { q: '그래도 새는 경우는?', a: '에러 메시지 문자열에 사용자 값을 넣는 코드다. 도구로는 못 막아서 코드 리뷰 규칙으로 둔다.' },
  ],
  related: ['non-token-401', 'i18n-lazy'],
}
