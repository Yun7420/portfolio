/** 이력서 경력기술서(v10)를 바탕으로 줄인 것. 숫자는 측정값만, 조건은 사례 페이지에 */
export type Project = {
  name: string
  sub?: string
  period: string
  side?: boolean
  service?: string
  role?: string
  points: string[]
  stack: string
  cases?: string[]
  /** 관련 코드 노트 id */
  notes?: string[]
  links?: { label: string; href: string }[]
}

export const projects: Project[] = [
  {
    name: '안심예방접종 통합서비스',
    sub: '성능 최적화 · 실사용자 성능 측정',
    period: '2026.10 – 2026.11',
    service: '사용자가 QR을 만들고 자가체크·비대면 진료를 받는 헬스케어 웹. 접종 시즌에 유입이 몰린다.',
    role: '측정 기반 초기 로딩 최적화 — 분석 · 적용 · 검증 · 실사용자 모니터링',
    points: [
      '첫 접속에 10개 언어 번역과 42개 화면 코드가 전부 실리던 구조를 번들 분석으로 확인. 번역은 쓰는 언어 1개만, 화면은 React.lazy로 나눠 초기 번들 gzip 575KB → 297KB(-48%), LCP·TTI 1.2초 단축. 적용 전·1단계·2단계를 같은 환경에서 빌드해 Lighthouse 모바일(저속 4G, 5회 중앙값)로 비교했다.',
      '첫 화면 JS의 63%를 차지하던 공통 디자인 시스템에서 무거운 컴포넌트만 별도 진입점으로 분리. 기존 화면 수정 없이 첫 화면 JS 861KB → 497KB(-42%), LCP 8.22s → 6.14s.',
      'web-vitals로 실사용자 LCP·INP·CLS와 원인 요소를 GA4에 수집. 개선 코드보다 수집 코드를 먼저 배포해 기준값을 잡고, 각 13일씩 비교해 모바일 LCP good 76.7% → 83.1%, CLS poor 44.4% → 0%.',
    ],
    stack: 'React · webpack-bundle-analyzer · Lighthouse CLI · web-vitals · GA4 · i18next · Module Federation · Turborepo',
    cases: ['bundle', 'rum'],
    notes: ['rum-web-vitals', 'cls-footer', 'i18n-lazy', 'sentry-pii', 'auth-return-flow'],
  },
  {
    name: 'VD-IMS (빔스)',
    sub: '백신 데이터 통합관리 시스템',
    period: '2024.02 – 현재',
    service: '병원·보건소·유통사가 백신 재고·접종·이상반응을 관리하는 B2B 관리 시스템.',
    role: '프론트엔드 아키텍처 개선 · 서비스 기능 개발 · 사용 통계 구축',
    points: [
      '기관별 기능 사용 통계: 공용 API 응답 한 곳에서 등록·수정·삭제·내보내기를 자동 수집하고, 화면 진입 자동 조회나 같은 조건 재호출은 걸러 「실제 사용」만 집계. 개인정보는 보내지 않고, 리모트 19개의 코드 수정은 0. GA4 + 구글 시트 + Looker Studio.',
      '메뉴를 옮길 때마다 공통 요청이 반복되고 실시간 알림(SSE)이 끊기던 원인(레이아웃 전체를 감싼 초기화 key)을 찾아, 공통 데이터는 React Query 캐시로, SSE는 앱 최상단으로 분리. 화면 이동 요청 76 → 32건(-58%).',
      '검색·필터 상태를 요소 단위로 나눠 필터 하나를 바꾸면 그 요소만 다시 그리도록 개선. React Query 옵션 정리, 요청 처리 후 관련 쿼리 무효화.',
      'Axios 인터셉터로 토큰 자동 갱신(401이면 재발급 후 원래 요청 재시도, 동시 만료는 한 번만 재발급), i18next 10개 로케일, styled-components → Tailwind CSS 마이그레이션.',
    ],
    stack: 'Next.js → Rspack SPA · Module Federation · TypeScript · React Query · Jotai · Tailwind CSS · SSE · i18next · Axios · GA4 · Looker Studio',
    cases: ['usage', 'dedupe'],
    notes: ['usage-pipeline', 'usage-from-api', 'rerender-scope', 'input-vs-query', 'query-options', 'token-refresh', 'non-token-401', 'modal-stack', 'i18n-locales', 'feature-folder'],
  },
  {
    name: '안심예방접종 통합서비스',
    sub: '운영 인프라 · 인증',
    period: '2024.02 – 현재',
    points: [
      'Sentry 도입: API 오류는 4xx·네트워크 끊김을 걸러 5xx만, 렌더링 크래시는 ErrorBoundary로 위치와 함께 보고. 무료 플랜 안에서 운영하고 메일 알림의 주소로 바로 들어가 대응. 의료 도메인이라 PII·IP·쿠키·쿼리스트링 전송은 차단.',
      'React 전환으로 NICE 본인인증 콜백을 받던 프론트 서버가 사라져, 인증 결과를 백엔드가 검증하는 흐름으로 재구성해 회원가입·아이디/비밀번호 찾기 구현. Kakao·Naver OAuth의 로그인·가입·계정 통합·복구를 한 콜백 흐름에서 분기.',
    ],
    stack: 'React · react-router-dom · TypeScript · TanStack Query · Tailwind CSS · react-i18next · Sentry',
  },
  {
    name: '우리가족백신수첩',
    sub: '하이브리드 앱 (iOS · Android)',
    period: '2025.02 – 현재',
    service: '안심예방접종 통합서비스의 앱 버전.',
    points: [
      'App Store 심사 거부 4건(Apple 로그인·권한 설명·인증 근거·의료정보 출처) 전건 대응해 정식 출시. 대응 과정은 블로그에 기록.',
      'FCM 푸시: iOS 네이티브 토큰을 JS 브릿지로 받아 Android와 같은 흐름으로 통합, 알림을 누르면 해당 화면으로 이동.',
      '고령층·저시력 사용자를 위한 큰 글씨 모드. 글자 스타일별 2단계를 정의하고 토글 하나로 앱 전체 전환, 설정 유지.',
      '앱에서는 소셜 로그인 콜백을 웹 리다이렉트로 받을 수 없어 커스텀 스킴 딥링크로 앱에 복귀시키는 웹/앱 분기.',
    ],
    stack: 'Vue.js · Ionic · TypeScript · Capacitor · FCM · Axios',
    notes: ['fcm-token-bridge', 'large-text-mode', 'app-store-review', 'spa-post-callback'],
  },
  {
    name: 'PV-IMS (핌스)',
    sub: '프론트엔드 구조 단독 설계',
    period: '2026.11 – 현재',
    service: '제약사가 백신 안전성(이상반응)을 모니터링하는 관리 시스템.',
    role: 'Module Federation 모노레포 설계부터 배포 파이프라인까지',
    points: [
      'host 1 + 업무별 remote 5 구조. host가 remote 주소 목록을 실행할 때 읽어 remote가 바뀌어도 host를 다시 빌드하지 않는다. 상태·API 클라이언트·i18n은 singleton으로 한 벌만.',
      'CI가 매번 6개 앱을 전부 빌드하던 원인(체크아웃마다 캐시 삭제)을 로그로 찾아 캐시 위치 고정. 캐시가 맞으면 타입 검사 10초 → 2초, 빌드 3초 → 1초. 바뀐 host·remote만 원자적으로 교체하고 변경이 없으면 배포 생략.',
    ],
    stack: 'React · TypeScript · Rsbuild · Module Federation · Turborepo · Tailwind CSS · shadcn/ui · Vitest · GitHub Actions · nginx',
    cases: ['mf'],
    notes: ['mf-runtime-remotes', 'ci-changed-units'],
  },
  {
    name: '사내 디자인 시스템',
    sub: '프레임워크 독립 · 런타임 공용화',
    period: '2026.12 – 현재',
    service: '통합 어드민·핌스 등 사내 제품이 함께 쓰는 공통 UI. 2개 제품 운영 적용, 5개로 확장 중.',
    role: '컨벤션 통합 · 구조 설계 · 배포 방식 결정 · 제품 적용 · 배포 서버 구성',
    points: [
      '두 제품이 같은 이름의 부품 20여 개를 각자 다른 속으로 갖고 있고, 속이 React 전용(Radix + cva)이라 Vue 제품에는 가져갈 수 없었다. 화면 규칙을 컨벤션 문서 하나로 먼저 합친 뒤 컴포넌트 CSS 18종·순수 JS 11모듈·토큰 203개·테마 4종을 외부 의존 0으로 추출.',
      '제품 쪽 React 래퍼는 겉 API를 그대로 두고 속만 바꿔 화면 코드 수정 없이 23종 전환. Radix가 하던 포커스·Esc·바깥 클릭은 브라우저 기본 dialog·popover 위에 직접 구현. Cascade Layers로 제품 Tailwind와 우선순위 충돌 방지.',
      'npm 패키지 대신 실행할 때 DS 서버에서 불러오는 구조. DS를 한 번 배포하면 제품은 다시 배포하지 않는다. 개발·운영 분리 배포를 GitHub Actions self-hosted 러너로 구성, 버전별 보관으로 되돌리기 경로 확보.',
      'axe-core로 테마 4종 × 라이트·다크 8조합 접근성 위반 0. 명도 대비 미달 1건을 찾아 수정.',
    ],
    stack: 'CSS(Cascade Layers · Custom Properties) · Vanilla JS · React · Rsbuild · pnpm workspace · nginx · GitHub Actions · axe-core',
    notes: ['ds-framework-free', 'ds-runtime-load'],
  },
  {
    name: '신규 프로젝트 표준 구축',
    sub: '전자예진 웹앱 · 회사 소개 홈페이지 · 통합 어드민',
    period: '2026.07 – 현재',
    service: '전자예진은 접종 현장 키오스크에서 접종자가 문진표를 미리 쓰고 의사가 보는 웹앱. 통합 어드민은 회사 전체 서비스를 한곳에서 관리하는 사내 어드민.',
    points: [
      '통합 어드민: Turbo와 Module Federation을 조합 시점(빌드타임·런타임)과 유지 비용으로 비교해 4명 팀에 맞는 Turbo 모노레포로 결정, 근거를 문서로 팀에 공유.',
      '전자예진: pnpm workspace + Turborepo 패키지 설계, GitHub Actions(PR 검증·개발·운영 배포), nginx와 certbot으로 HTTPS까지 직접 구성해 초기 인프라 병목 해소. 로그인은 Zod + react-hook-form 검증, Jotai 토큰 저장으로 재방문 자동 로그인.',
      '홈페이지: PR 검증을 바뀐 패키지와 그 패키지를 쓰는 패키지만 검사하도록(turbo --filter) 해 CI 시간 단축.',
    ],
    stack: 'React 19 · TypeScript · Vite · Tailwind CSS · Zod · react-hook-form · Jotai · TanStack Query · Turborepo · nginx · Let’s Encrypt',
    notes: ['reusable-deploy', 'pr-ci-filter', 'login-form-stack', 'project-foundation'],
  },
  {
    name: '미란다',
    sub: 'Flutter 현장 앱',
    period: '2024.02 – 현재',
    points: ['버전 태그를 push하면 APK·AAB·version.json을 자동 빌드·업로드하고, 앱이 버전을 비교해 앱 안에서 업데이트하는 OTA 파이프라인. 스토어 심사 없이 현장 배포.'],
    stack: 'Flutter · Dart · GitHub Actions · Google Drive API',
    notes: ['ota-update'],
  },
  {
    name: 'Agent Dashboard',
    sub: 'AI 코딩 세션 관리 도구 · 오픈소스',
    period: '2026.11 – 현재',
    side: true,
    points: [
      'AI 코딩 도구를 여러 세션 동시에 쓰면 어떤 세션이 멈췄는지 창마다 열어 봐야 했다. 한 화면에서 보는 대시보드로 만들어 npx 한 줄 설치로 npm에 출시하고 팀원에게 공유.',
      '로컬 서버라도 외부 명령이 들어오지 않도록 루프백 전용 접속, Host·Origin 검사, 토큰 기반 로그인 쿠키, 클릭재킹 차단을 직접 설계.',
    ],
    stack: 'Node.js · TypeScript · npm',
    links: [{ label: 'GitHub', href: 'https://github.com/Yun7420/agent-dashboard' }],
  },
  {
    name: '가도돼멍',
    sub: '반려동물 동반 장소 · 펫 캠핑 탐색 서비스',
    period: '2026.07 – 현재',
    side: true,
    service: '운영 중. 2026 관광데이터 활용 공모전 팀 프로젝트. 사용자 웹앱·관리자 콘솔 프론트엔드 담당.',
    points: [
      'OpenAPI → orval 생성 코드를 도메인 래퍼로 감싸 응답 공통 껍데기를 벗기고 이름을 정리. 공용 타입 위치가 바뀌는 스펙 변경에도 import 1곳만 수정(화면·스토어 9개 파일 수정 0).',
      'Kakao Maps SDK를 ref로 제어해 지도는 한 번만 만들고 장소가 바뀌면 마커만 다시 그린다. 클러스터링·상황별 핀, 버튼 → 지도 명령은 Zustand 구독으로 전달.',
    ],
    stack: 'React 19 · TypeScript · Vite · Turborepo · TanStack Query · Zustand · Kakao Maps SDK · orval',
    links: [{ label: '서비스', href: 'https://gadomung.kr' }],
    notes: ['orval-domain-wrapper', 'map-command-store'],
  },
]
