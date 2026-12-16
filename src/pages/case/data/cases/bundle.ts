import type { CaseStudy } from './types'

export const bundle: CaseStudy = {
  id: 'bundle',
  project: '안심예방접종 통합서비스',
  title: '초기 로딩 최적화',
  oneLine: '첫 접속에 필요 없는 번역·화면·컴포넌트를 걷어내 초기 번들을 절반으로',
  period: '2026.10',
  kpis: [
    { label: '초기 번들 (gzip)', before: '575KB', after: '297KB', delta: '-48%' },
    { label: '앱 시작 모듈 수', before: '388', after: '21', delta: '-95%' },
    { label: '첫 화면 JS (디자인 시스템 분리)', before: '861KB', after: '497KB', delta: '-42%' },
    { label: 'LCP · TTI', after: '1.2초 단축', hint: 'Lighthouse 모바일, 로그인 화면' },
  ],
  problem: [
    '접종 시즌에 유입이 몰리는 서비스인데, 첫 접속에 10개 언어 번역 전부와 42개 화면 코드가 한꺼번에 내려오고 있었습니다. 사용자는 한 언어로 한 화면만 보는데도요.',
    '번들 분석기로 보니 첫 화면 JS의 63%는 여러 프로젝트가 함께 쓰는 공통 디자인 시스템이었습니다. 별도로 빌드된 패키지라 tree-shaking이 되지 않아, 이 화면에서 쓰지 않는 리치 텍스트 에디터와 테이블 컴포넌트까지 같이 로드되고 있었습니다.',
  ],
  options: [
    {
      name: '번역을 사용 언어 1개만 동적 로드',
      summary: '1단계 — 가장 크고 가장 안전한 몫부터',
      pros: ['10개 중 9개 언어 파일이 첫 접속에서 빠짐', '화면 코드는 그대로'],
      cons: ['언어를 바꿀 때 해당 파일 1회 로드'],
      chosen: true,
    },
    {
      name: '화면 42개를 React.lazy로 분할',
      summary: '2단계 — 앱 시작 코드를 화면 단위로',
      pros: ['앱 시작 모듈 388 → 21개', '화면을 늘려도 첫 접속 용량이 늘지 않음'],
      cons: ['화면 이동 시 해당 화면 2~15KB 1회 로드 (이후 캐시)'],
      chosen: true,
    },
    {
      name: '디자인 시스템 무거운 컴포넌트만 별도 진입점으로',
      summary: '3단계 — 공통 틀은 두고 무거운 것만 떼기',
      pros: ['여러 프로젝트가 쓰는 공통 패키지 구조 유지', '기존 화면 수정 0'],
      cons: ['무거운 컴포넌트는 import 경로가 하나 더 생김'],
      chosen: true,
    },
  ],
  flow: {
    caption: '같은 환경에서 빌드한 세 버전을 같은 조건으로 측정해 단계별 몫을 나눠 봤습니다.',
    steps: [
      { title: '번들 분석', detail: '무엇이 첫 접속에 실리는지 크기 순으로 확인', tone: 'muted' },
      { title: '1단계 · 번역 지연 로드', detail: '사용 언어 1개만 → 초기 번들 -38%, LCP·TTI 각 0.8초 단축' },
      { title: '2단계 · 화면 분할', detail: 'React.lazy + Suspense → 누적 -48%' },
      { title: '측정 왜곡 차단', detail: '외부 분석 스크립트 지연이 결과를 흔드는 것을 찾아 차단 조건으로 재측정', tone: 'warn' },
      { title: '디자인 시스템 분리', detail: '첫 화면 JS -42%, LCP 8.22s → 6.14s, TBT 161ms → 49ms', tone: 'brand' },
    ],
  },
  code: {
    title: '사용 언어만 불러오기 + 화면 단위 분할 (패턴 예시)',
    lang: 'ts',
    note: '실제 서비스 코드가 아니라, 같은 패턴을 설명하려고 새로 쓴 예시입니다.',
    source: `// i18n: 모든 언어를 import 하지 않고, 쓰는 언어만 그때 불러온다
const loaders = import.meta.glob<{ default: Record<string, string> }>('./locales/*.json')

export async function loadLocale(lang: string) {
  const load = loaders[\`./locales/\${lang}.json\`] ?? loaders['./locales/ko.json']
  const { default: messages } = await load()
  i18n.addResourceBundle(lang, 'translation', messages, true, true)
  await i18n.changeLanguage(lang)
}

// 라우트: 화면마다 별도 청크 → 앱 시작 코드에는 화면 목록만 남는다
const routes = [
  { path: '/sign-in', page: lazy(() => import('./pages/SignIn')) },
  { path: '/self-check', page: lazy(() => import('./pages/SelfCheck')) },
  // ...
]

export function AppRoutes() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Routes>
        {routes.map(({ path, page: Page }) => (
          <Route key={path} path={path} element={<Page />} />
        ))}
      </Routes>
    </Suspense>
  )
}`,
  },
  charts: [
    {
      kind: 'bars',
      title: '초기 번들 크기 (gzip, 번들 분석)',
      unit: 'KB',
      lowerIsBetter: true,
      items: [
        { label: '적용 전', value: 575, stage: 'before' },
        { label: '1단계 · 번역', value: 357, stage: 'mid' },
        { label: '2단계 · 화면 분할', value: 297, stage: 'after' },
      ],
    },
    {
      kind: 'bars',
      title: '첫 화면 JS — 디자인 시스템 진입점 분리',
      unit: 'KB',
      lowerIsBetter: true,
      items: [
        { label: '분리 전', value: 861, stage: 'before' },
        { label: '분리 후', value: 497, stage: 'after' },
      ],
    },
  ],
  conditions: [
    'Lighthouse CLI 모바일 프로필 (저속 4G · CPU 4배 감속), 5회 측정 중앙값',
    '적용 전 / 1단계 / 2단계를 같은 환경에서 각각 빌드해 같은 조건으로 측정',
    '외부 분석 스크립트를 차단한 조건으로 재측정 — 외부 서버 응답에 따라 값이 흔들리는 것을 확인했기 때문',
    '번들 크기는 번들 분석기 gzip 기준, 첫 화면 JS는 Lighthouse 전송량 기준',
  ],
  limits: [
    '실험실 측정(Lighthouse)은 통제된 조건이라, 실제 사용자 기기에서도 좋아졌는지는 따로 확인해야 했습니다 → 실사용자 성능 측정(RUM) 사례로 이어집니다.',
    '화면 분할 뒤에는 화면 이동 때 해당 화면 코드(2~15KB)를 한 번 더 받습니다. 첫 접속 비용을 화면별로 나눠 내는 선택이라 받아들였습니다.',
  ],
  questions: [
    {
      q: '왜 번역부터 했나요?',
      a: '분석해 보니 번역 10개 언어가 가장 큰 몫이었고, 화면 코드를 건드리지 않아 위험이 가장 작았습니다. 큰 몫·작은 위험부터 하고, 단계마다 측정해서 각 단계의 효과를 따로 말할 수 있게 했습니다.',
    },
    {
      q: '디자인 시스템을 왜 통째로 고치지 않았나요?',
      a: '여러 프로젝트가 함께 쓰는 패키지라 구조를 바꾸면 영향 범위가 이 서비스를 넘어갑니다. 공통 틀은 그대로 두고 무거운 컴포넌트만 별도 진입점으로 떼어, 기존 화면 수정 없이 첫 화면 JS를 42% 줄였습니다.',
    },
  ],
}
