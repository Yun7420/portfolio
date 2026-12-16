import type { CaseStudy } from './types'

export const usage: CaseStudy = {
  id: 'usage',
  project: 'VD-IMS (빔스)',
  title: '개인정보 0의 기관별 기능 사용 통계',
  oneLine: '현장에 가지 않고도 「어느 기관이 무엇을 실제로 쓰는지」 — 코드 한 곳에서, 개인정보 없이',
  period: '2026.11 – 2026.12',
  kpis: [
    { label: '전송하는 개인정보', after: '0', hint: '이름·연락처·검색어 미전송' },
    { label: '수정한 리모트 코드', after: '0 / 19', hint: '공용 API 응답 1곳에서 수집' },
    { label: '테스트 기관 제외', after: '이중', hint: '백엔드 플래그 + 시트 마스터' },
    { label: '집계 기준', after: '진입 ≠ 사용', hint: '자동 호출은 걸러 「실제 사용」만' },
  ],
  problem: [
    '병원·보건소·유통사가 쓰는 B2B 관리 시스템이라 기능이 많고, 사용자도 무엇을 써야 할지 모르는 상황이었습니다. 그런데 어느 기관이 어떤 기능을 실제로 쓰는지는 아무도 몰라, 우선순위를 감으로 정하고 있었습니다.',
    '조건은 세 가지였습니다. 개인정보는 절대 보내지 않을 것, 내부 테스트 기관은 빼고 셀 것, 개발자가 아니어도 「기관 – 기능 – 건수」 표를 바로 볼 수 있을 것.',
  ],
  options: [
    {
      name: '버튼마다 추적 코드 삽입',
      summary: '정확하지만 수작업',
      pros: ['원하는 것만 정확히'],
      cons: ['리모트 19개·수백 곳 수정', '새 기능마다 빠뜨리기 쉬움'],
    },
    {
      name: '클릭 자동 수집',
      summary: '설정만으로 모든 클릭',
      pros: ['코드 수정 거의 없음'],
      cons: ['버튼·목록 글자에 개인정보가 섞일 위험', '「눌러 봤다」와 「썼다」 구분 불가'],
    },
    {
      name: '공용 API 응답 1곳에서 판단',
      summary: '모든 화면이 같은 API 인스턴스를 쓴다는 점을 이용',
      pros: ['한 곳 수정으로 전체', '등록·수정·삭제·검색·상세·내보내기를 요청 종류로 구분', '값은 보내지 않고 종류만'],
      cons: ['API가 없는 화면 동작(탭 전환 등)은 안 잡힘'],
      chosen: true,
    },
  ],
  flow: {
    caption: '측정 도구 안에는 숫자 ID뿐이고, 기관 이름은 보고서 단계에서만 붙습니다.',
    steps: [
      { title: '로그인', detail: '숫자 기관 ID · 테스트 여부 · 권한만 사용자 속성으로', tone: 'muted' },
      { title: '화면 이동', detail: '실제 주소 대신 라우트 패턴, ID·한글은 [id]로' },
      { title: 'API 응답 1곳', detail: '사람이 한 행동만 골라 기능·동작 종류로 기록' },
      { title: 'GA4', detail: '운영 배포에만 측정 ID 주입 · 숫자 ID만 저장', tone: 'brand' },
      { title: '시트 매핑 → 대시보드', detail: 'ID ↔ 기관명은 사내 시트에서, 테스트 기관 이중 제외' },
    ],
  },
  code: {
    title: '「사람이 한 행동」만 세는 판단 (패턴 예시)',
    lang: 'ts',
    note: '실제 서비스 코드가 아니라, 같은 패턴을 설명하려고 새로 쓴 예시입니다. 규칙의 모양만 보여 줍니다.',
    source: `type Action = 'create' | 'update' | 'delete' | 'search' | 'detail' | 'export'

const lastQuery = new Map<string, string>() // 목록 API별 지난 조건
let quietUntil = 0 // 등록·수정·삭제 직후 자동 새로고침은 세지 않는 구간

export function classify(res: AxiosResponse, now = Date.now()): Action | null {
  const method = res.config.method?.toUpperCase()
  const path = toPattern(res.config.url ?? '') // /items/123 → /items/[id]

  if (res.config.responseType === 'blob') return 'export'

  if (method !== 'GET') {
    quietUntil = now + 1500
    return method === 'POST' ? 'create' : method === 'DELETE' ? 'delete' : 'update'
  }

  if (isDetail(path)) return isRightAfterNavigation(now) ? null : 'detail'

  // 목록: 처음 불린 것은 화면이 알아서 부른 것 → 세지 않는다
  const query = stableKeys(res.config.params) // 값은 비교에만 쓰고, 보내지 않는다
  const prev = lastQuery.get(path)
  lastQuery.set(path, query)
  if (prev === undefined || prev === query || now < quietUntil) return null
  return 'search'
}

// 보내는 것은 "어떤 기능에서 어떤 종류의 동작이 있었다" 뿐
// track('feature_use', { feature: featureOf(path), action, page_type })`,
  },
  details: {
    title: '게시판 화면 하나에서 일어나는 일 — API 9번 중 6번만 기록',
    rows: [
      ['화면 진입 → 자동 목록 조회', '첫 호출 → 세지 않음'],
      ['제목으로 검색', '지난번과 조건이 다름 → search'],
      ['한 건 열기', '이동 직후 자동 호출이 아님 → detail'],
      ['등록 / 수정 / 삭제', 'create / update / delete'],
      ['등록 후 자동 목록 갱신', '조용히 하는 구간 → 세지 않음'],
      ['탭에 다시 돌아옴 (자동 갱신)', '조건 같음 → 세지 않음'],
      ['엑셀 내보내기', '파일 응답 → export'],
    ],
  },
  charts: [],
  conditions: [
    '12월 운영 배포 후 수집 시작을 확인했고, 결과 분석은 진행 중입니다 — 사용 통계 숫자는 데이터가 쌓인 뒤에 공개합니다.',
    '개발 서버에서 조회·등록·수정·삭제·내보내기를 직접 실행해 이벤트가 규칙대로 남는지 확인',
    '측정 도구에는 숫자 기관 ID만 저장, 기관명은 사내 시트에서 보고서 단계에만 결합',
  ],
  limits: [
    'API가 없는 동작(탭 전환, 모달만 열기)은 잡히지 않습니다.',
    '처음 불리는 목록 조회는 사람이 눌렀어도 「화면이 부른 것」으로 보고 세지 않습니다. 대신 그 안에서의 검색·페이지 이동은 셉니다.',
    '테스트 기관 플래그는 백엔드 배포 시점에 의존하므로, 시트 마스터로 한 번 더 걸러 순서에 상관없이 실기관만 남게 했습니다.',
  ],
  questions: [
    {
      q: '왜 기관 이름을 측정 도구에 보내지 않았나요?',
      a: '외부 서비스로 나가는 정보를 최소화하려고 숫자 ID만 보내고, 이름은 사내 시트에서 보고서 단계에서만 붙였습니다. 기관이 늘어도 배포 없이 시트 한 줄로 끝납니다.',
    },
    {
      q: '진입(page_view)만 보면 안 되나요?',
      a: '습관적으로 메뉴를 눌러 보거나 잘못 누른 경우가 섞입니다. 목적이 「쓰지 않는 기능 줄이기」라서 「들어왔지만 아무것도 안 한 메뉴」를 구분해야 했습니다.',
    },
  ],
}
