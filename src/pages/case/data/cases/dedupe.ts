import type { CaseStudy } from './types'

export const dedupe: CaseStudy = {
  id: 'dedupe',
  project: 'VD-IMS (빔스)',
  title: '화면 이동 중복 요청 제거',
  oneLine: '가장 깔끔해 보이는 수정 대신, 기존 동작을 깨지 않는 수정을 골랐습니다',
  period: '2026.10',
  kpis: [
    { label: '화면 이동 22회 요청 수', before: '76건', after: '32건', delta: '-58%' },
    { label: '헤더 공통 요청 반복', before: '44건', after: '1건', hint: '캐시 만료 후 1회는 의도' },
    { label: '실시간 알림(SSE) 연결', before: '이동마다 재연결', after: '로그인 시 1회' },
    { label: '의료진 알림', before: '60초 주기 조회', after: 'SSE 구독' },
  ],
  problem: [
    '처음 계획은 비활성화돼 있던 전역 캐시 기본값을 켜는 것이었습니다. 하지만 여러 기관이 동시에 바꾸는 재고·주문 데이터라 실시간성이 중요한 화면이 많아, 전역 캐싱은 검증 후 보류했습니다.',
    '대신 메뉴를 실제로 이동하며 요청을 세어 보니, 화면 이동 22회 동안 요청 76건 중 44건이 화면마다 반복되는 헤더 공통 요청이었고, 실시간 알림 연결도 이동할 때마다 끊겼다 다시 붙고 있었습니다.',
    '원인은 페이지별 상태를 초기화하려고 둔 key가 레이아웃 전체를 감싸고 있어, 헤더까지 매번 새로 만들어지는 구조였습니다.',
  ],
  options: [
    {
      name: 'A. key 범위를 페이지 영역으로 축소',
      summary: '가장 깔끔해 보이는 수정',
      pros: ['헤더가 다시 만들어지지 않음'],
      cons: ['토큰 동기화·드롭다운 닫기·모달 정리·알림 갱신이 「다시 만들어짐」에 기대고 있었음 → 4가지가 깨짐'],
    },
    {
      name: 'B. 전역 캐시 기본값 켜기',
      summary: '처음 계획',
      pros: ['코드 변경이 적음'],
      cons: ['실시간 데이터가 낡아 보일 위험', '원인(재생성)은 그대로'],
    },
    {
      name: 'C. 구조는 두고 데이터·연결만 밖으로',
      summary: '공통 데이터는 쿼리 캐시로, SSE는 앱 최상단으로',
      pros: ['기존 동작 4가지 유지', '재생성돼도 캐시·연결이 살아 있음'],
      cons: ['헤더는 여전히 다시 그려짐 (요청은 나가지 않음)'],
      chosen: true,
    },
  ],
  flow: {
    caption: '「key를 줄이면 무엇이 깨지는가」를 코드와 실측으로 먼저 확인한 뒤 C를 골랐습니다.',
    steps: [
      { title: '요청 계측', detail: '메뉴 15개 · 화면 이동 22회 · 76건', tone: 'muted' },
      { title: '원인', detail: '레이아웃 전체를 감싼 초기화 key', tone: 'warn' },
      { title: '의존 동작 확인', detail: '토큰 · 드롭다운 · 모달 · 알림 갱신' },
      { title: '데이터 → 쿼리 캐시', detail: '알림 목록 60초, 공지 5분 캐시' },
      { title: '연결 → 앱 최상단', detail: '시스템 알림 SSE 1회 연결, 의료진 알림은 백엔드와 협의해 SSE로', tone: 'brand' },
    ],
  },
  code: {
    title: '다시 만들어져도 요청이 나가지 않게 (패턴 예시)',
    lang: 'tsx',
    note: '실제 서비스 코드가 아니라, 같은 패턴을 설명하려고 새로 쓴 예시입니다.',
    source: `// 전: 헤더가 다시 만들어질 때마다 useEffect 가 다시 요청
// useEffect(() => { fetchAlarms().then(setAlarms) }, [])

// 후: 캐시는 앱 최상단 QueryClient 에 있다 → 헤더가 다시 만들어져도 캐시를 그대로 읽는다
export function useAlarms(enabled: boolean) {
  return useQuery({
    queryKey: ['alarms'],
    queryFn: fetchAlarms,
    enabled,
    staleTime: 60_000,
    refetchOnWindowFocus: false,
  })
}

// 실시간 연결은 화면 이동과 상관없는 곳(앱 최상단)에서 한 번만
export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RealtimeBridge /> {/* SSE 연결 + 신호가 오면 해당 쿼리만 무효화 */}
      <Layout key={pathname}>{/* 기존 구조 그대로 */}</Layout>
    </QueryClientProvider>
  )
}`,
  },
  charts: [
    {
      kind: 'bars',
      title: '화면 이동 22회 동안 나간 요청',
      unit: '건',
      lowerIsBetter: true,
      items: [
        { label: '전', value: 76, display: '76건', stage: 'before' },
        { label: '후', value: 32, display: '32건', stage: 'after' },
      ],
    },
    {
      kind: 'bars',
      title: '그중 헤더 공통 요청 반복',
      unit: '건',
      lowerIsBetter: true,
      items: [
        { label: '전', value: 44, display: '44건', stage: 'before' },
        { label: '후', value: 1, display: '1건', stage: 'after' },
      ],
    },
  ],
  conditions: [
    '개발 서버, 관리자 계정으로 메뉴 15개를 같은 순서로 이동(화면 이동 22회)',
    '요청 수는 결정적인 지표라 같은 시나리오 1회 측정 — 실제 서버라 반복 호출을 최소화',
    '남은 헤더 요청 1건은 60초 캐시가 만료된 뒤의 의도된 재조회',
  ],
  limits: [
    '헤더 컴포넌트 자체는 여전히 이동마다 다시 그려집니다. 요청과 연결만 밖으로 뺀 것이라, 구조 정리는 다음 과제로 남겼습니다.',
    '검증 중 로그인 직후 알림 목록이 두 번 불리는 것을 발견해 프론트 중복은 고치고, 서버가 보내는 불필요한 신호는 백엔드에 전달했습니다.',
  ],
  questions: [
    {
      q: 'A안이 더 깔끔한데 왜 C안인가요?',
      a: 'key를 줄이면 토큰 동기화, 드롭다운 닫기, 모달 정리, 의료진 알림 갱신 네 가지가 깨지는 것을 코드와 실측으로 확인했습니다. 원인을 고치는 것보다 사용자에게 보이는 문제(요청·끊김)를 안전하게 없애는 쪽을 먼저 택했습니다.',
    },
  ],
}
