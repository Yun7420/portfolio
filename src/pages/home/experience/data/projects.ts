/**
 * 프로젝트 = 이력서 경력기술서와 같은 내용·같은 순서 (회사 업무 → 사이드).
 * 숫자는 측정한 값만, 조건은 사례(cases.ts)의 "측정 조건"에 적는다.
 */
export type ProjectKind = 'company' | 'side'

export type Highlight = {
  title: string
  bullets: string[]
}

export type Project = {
  id: string
  name: string
  alias?: string
  kind: ProjectKind
  service: string
  period: string
  role?: string
  stack: string[]
  highlights: Highlight[]
  /** 깊게 정리한 사례 id */
  caseIds?: string[]
  links?: { label: string; href: string }[]
}

export const projects: Project[] = [
  {
    id: 'user-web-perf',
    name: '안심예방접종 통합서비스',
    alias: '성능 최적화 · 실사용자 성능 측정',
    kind: 'company',
    service: '사용자가 QR을 생성하고 자가체크·비대면 진료를 받는 헬스케어 웹 플랫폼 (접종 시즌에 유입 집중)',
    period: '2026.10 — 2026.11',
    role: '측정 기반 초기 로딩 최적화 (분석 · 적용 · 검증 · 실사용자 모니터링)',
    stack: ['React', 'webpack-bundle-analyzer', 'Lighthouse CLI', 'web-vitals', 'GA4', 'i18next', 'React.lazy', 'Suspense', 'Module Federation', 'Turborepo'],
    caseIds: ['bundle', 'rum'],
    highlights: [
      {
        title: '초기 번들 지연 로딩 — gzip 575KB → 297KB (-48%), LCP·TTI 1.2초 단축',
        bullets: [
          '첫 접속에 10개 언어 번역과 42개 화면 코드가 전량 로드되는 구조를 번들 분석으로 확인',
          '번역을 사용 언어 1개만 동적 로드 → 초기 번들 -38%, LCP·TTI 각 0.8초 단축',
          '42개 화면을 React.lazy + Suspense로 분할 → 앱 시작 모듈 388 → 21개(-95%), 누적 초기 번들 -48%',
          '적용 전 / 1단계 / 2단계를 같은 환경에서 빌드해 Lighthouse 모바일(저속 4G, 5회 중앙값)로 비교, 외부 분석 스크립트 지연이 측정을 왜곡하는 것을 찾아 차단 조건으로 재측정',
        ],
      },
      {
        title: '디자인 시스템 Barrel Export 분리 — 첫 화면 JS 861KB → 497KB (-42%)',
        bullets: [
          '첫 화면 JS의 63%를 공통 디자인 시스템이 차지하고, 별도 빌드 구조라 tree-shaking이 안 돼 쓰지 않는 리치 텍스트 에디터·MUI 테이블까지 로드되는 것을 확인',
          '여러 프로젝트가 쓰는 공통 틀은 유지한 채 무거운 컴포넌트만 별도 진입점으로 분리 → 기존 화면 수정 0, LCP 8.22s → 6.14s, TBT 161ms → 49ms (Lighthouse 모바일 5회 중앙값)',
        ],
      },
      {
        title: '실사용자 성능 측정(RUM) 구축 — 모바일 LCP good 76.7% → 83.1%, CLS poor 44.4% → 0%',
        bullets: [
          'web-vitals로 실사용자 LCP·INP·CLS와 원인 요소를 GA4에 수집, 개선 코드보다 수집 코드를 먼저 운영 배포해 2주 기준값 확보',
          '1차(번들 개선 전후 각 13일, 모바일 이벤트 1,866 / 1,118건): LCP good 76.7% → 83.1%, LCP 평균 -249ms, INP 평균 80ms → 60ms(-25%)',
          '2차: 수집한 원인 요소로 CLS poor의 86%가 늦게 그려지는 본문에 밀리는 푸터임을 특정, 1차 비교가 오염되지 않게 다음 배포로 분리해 수정 → 각 13일 비교 CLS poor 44.4% → 0% (good 43.9% → 88.4%, 사후 모바일 CLS 121건 중 poor 0건)',
        ],
      },
    ],
  },
  {
    id: 'vd-ims',
    name: 'VD-IMS',
    alias: '빔스 — 백신 데이터 통합관리 시스템',
    kind: 'company',
    service: '병원·보건소·유통사가 백신 재고·접종·이상반응을 관리하는 B2B 관리 시스템 (운영 기관 23곳)',
    period: '2024.02 — 현재',
    role: '프론트엔드 아키텍처 개선 · 서비스 기능 개발 · 사용 통계 구축',
    stack: ['Next.js', 'Rspack', 'Module Federation', 'TypeScript', 'TanStack Query', 'Jotai', 'Tailwind CSS', 'SSE', 'i18next', 'Axios', 'GA4', 'Looker Studio'],
    caseIds: ['usage', 'dedupe'],
    highlights: [
      {
        title: '기관별 기능 사용 통계 구축 — 개인정보 0 · 테스트 기관 자동 제외 · 진입과 실제 사용 구분',
        bullets: [
          '기능이 많아 사용자가 무엇을 써야 할지 모르는 문제를 정리하기 위해, 현장 실증 없이도 기관별 실제 사용을 데이터로 보도록 GA4 + 구글 시트 + Looker Studio 대시보드를 구축',
          '공용 API 인스턴스 응답 1곳에서 등록·수정·삭제·재검색·상세·내보내기를 자동 수집하고, 화면 진입 자동 조회·같은 조건 재호출·등록 후 목록 갱신은 걸러 「실제 사용」만 집계 (리모트 19개 코드 수정 0)',
          '이름·연락처 등 개인정보는 전송하지 않음: 주소는 라우트 패턴으로, ID·한글 값은 [id]로 치환, 검색어 미전송, 운영 배포에만 측정 ID 주입',
          '테스트 기관은 백엔드에 요청한 플래그와 시트 마스터로 이중 제외하도록 설계해, 팀 간 배포 순서와 무관하게 실기관만 집계',
        ],
      },
      {
        title: '화면 이동 중복 요청 제거 — 요청 76 → 32건 (-58%)',
        bullets: [
          '메뉴 이동마다 헤더 공통 요청이 반복되고 실시간 알림(SSE)이 끊겼다 재연결되는 원인(레이아웃 전체를 감싼 초기화 key)을 찾아, 구조는 유지한 채 공통 데이터는 React Query 캐시로, SSE는 앱 최상단으로 분리',
          '주기 조회하던 의료진 알림은 백엔드와 협의해 SSE 구독으로 전환',
          '실시간성이 중요한 데이터가 많아 전역 캐싱은 검증 후 보류하고 변경이 드문 쿼리에만 적용',
        ],
      },
      {
        title: '리렌더 범위 격리 — 필터 1개 변경 시 페이지 전체 리렌더 제거',
        bullets: [
          '혼재된 상태가 형제 컴포넌트까지 전파되는 구조를, 검색·필터를 요소 단위로 나누고 팀 표준(store / selector / actions)으로 재설계해 각 컴포넌트가 자기 상태만 구독하도록 개선 → 셀렉트를 바꾸면 그 셀렉트만, 입력하면 입력창만 다시 그려지는 것을 React DevTools Highlight updates로 확인',
          '(자동 등록 화면) 검색은 입력값과 조회값을 분리하도록 설계해 타이핑 중엔 입력창만 다시 그리고 검색 실행 때만 조회 (글자마다 조회하면 10글자에 10회 나갈 요청을 실행 시 1회로)',
          'React Query 옵션 정리(탭 복귀 재호출 차단·네트워크 복구 때만 재조회·staleTime 30초·페이지 전환 시 이전 데이터 유지·enabled 가드), 검색·필터 변경 시 1페이지로 자동 리셋, 상담 요청 처리 후(성공·실패 모두) 관련 목록 쿼리를 무효화해 낡은 화면이 남지 않게 함',
        ],
      },
      {
        title: '토큰 자동 갱신 · 구조 표준화',
        bullets: [
          'Axios 인터셉터로 언어·토큰 자동 주입, 토큰 만료(401) 시 재발급 후 원래 요청 재시도, 동시에 만료된 여러 요청이 하나의 재발급을 함께 기다리는 single-flight 처리 → 중복 재발급 제거, 로그아웃 없이 작업 지속',
          '관리자 공통 요청 훅의 서버 에러는 안내 모달로, 토큰 문제가 아닌 401(업무 거절 등)은 로그아웃 대신 서버 안내 문구로 처리',
          'Path Alias(tsconfig)·디자인 토큰(색상·타이포그래피)으로 구조·스타일 표준화, Feature 폴더 + Barrel Export 구조로 리모트 구성, Stack 구조 공통 모달 구현 → 사내 디자인 시스템 모달로 통합, styled-components → Tailwind CSS 마이그레이션 (Tailwind 브레이크포인트로 반응형 대응)',
          'i18next 다국어 구축·확장(총 10개 로케일), 언어별 번역 키 동기화, 이후 신규 화면마다 번역 키 적용',
        ],
      },
    ],
  },
  {
    id: 'user-web-infra',
    name: '안심예방접종 통합서비스',
    alias: '운영 인프라 · 인증',
    kind: 'company',
    service: '위 성능 최적화와 같은 서비스',
    period: '2024.02 — 현재',
    stack: ['React', 'react-router-dom', 'TypeScript', 'TanStack Query', 'Tailwind CSS', 'react-i18next', 'Sentry'],
    highlights: [
      {
        title: 'Sentry 운영 모니터링 도입 — 사후 수동 확인 → 실시간 알림',
        bullets: [
          'API 오류는 공통 핸들러에서 4xx·네트워크 끊김을 걸러 5xx만 보고 + ErrorBoundary로 렌더링 크래시를 컴포넌트 위치와 함께 포착 → 무료 플랜 내 운영, 메일 알림의 화면 주소로 바로 들어가 대응',
          '의료 도메인 PII 차단: 기본 PII 수집 비활성화 + IP·쿠키·쿼리스트링·콘솔 로그 전송 차단',
        ],
      },
      {
        title: 'NICE 본인인증 · 소셜 로그인',
        bullets: [
          'React 전환으로 NICE 콜백을 받던 프론트 서버가 사라져, 인증 결과를 백엔드로 넘겨 검증받는 흐름으로 재구성해 회원가입·아이디 찾기·비밀번호 찾기 구현',
          'Kakao·Naver OAuth 코드 방식, 로그인·가입·계정 통합·복구를 한 콜백 흐름에서 분기, 일회성 인증 코드 중복 실행 방지 가드로 재실행 이슈 차단',
        ],
      },
    ],
  },
  {
    id: 'vaccine-book',
    name: '우리가족백신수첩',
    alias: '하이브리드 웹앱',
    kind: 'company',
    service: '안심예방접종 통합서비스의 앱 버전 (iOS·Android)',
    period: '2025.02 — 현재',
    stack: ['Vue.js', 'Ionic', 'TypeScript', 'Capacitor', 'FCM', 'Axios'],
    highlights: [
      {
        title: '알림 · 인증 · 접근성 · 앱 심사',
        bullets: [
          'App Store 심사 거부 4건(Apple 로그인·권한 설명·인증 근거·의료정보 출처·면책) 전건 대응 → 정식 출시, 대응 과정을 블로그에 기록',
          'FCM 푸시: 기기 토큰을 가입·로그인 때 앱 여부와 함께 서버에 등록, iOS 네이티브 토큰을 JS 브릿지로 전달해 Android와 같은 흐름으로 통합, 알림 탭 시 해당 화면 이동',
          '큰 글씨 모드(고령층·저시력 사용자): 글자 스타일별 기본/큰 크기 2단계 정의, 토글 하나로 앱 전체 전환·설정 유지(Pinia + 로컬 저장)',
          '앱에서는 소셜 로그인 콜백을 웹 리다이렉트로 받을 수 없어 callback.html → 커스텀 스킴 딥링크로 앱에 복귀, 웹/앱 환경별 인증 분기 (Apple 로그인 포함), NICE 본인인증 콜백은 Express 프론트 서버에서 처리',
        ],
      },
    ],
  },
  {
    id: 'pv-ims',
    name: 'PV-IMS',
    alias: '핌스 — 프론트엔드 구조 단독 설계',
    kind: 'company',
    service: '제약사가 백신 안전성(이상반응)을 모니터링하는 관리 시스템',
    period: '2026.11 — 현재',
    role: 'Module Federation 모노레포 설계부터 배포 파이프라인까지 프론트엔드 전 영역',
    stack: ['React', 'TypeScript', 'Rsbuild', 'Rspack', 'Module Federation', 'Turborepo', 'pnpm', 'Tailwind CSS', 'shadcn/ui', 'Vitest', 'GitHub Actions', 'NGINX'],
    caseIds: ['mf'],
    highlights: [
      {
        title: 'Rsbuild 기반 Module Federation 모노레포 설계 — remote 빌드 1초 이내',
        bullets: [
          'host 1 + 업무별 remote 5 구조를 단독 설계, host가 remote 주소 목록을 런타임에 읽어 remote가 바뀌어도 host 재빌드 없음',
          '공용 패키지(상태·API 클라이언트·i18n)를 singleton으로 공유해 앱 전체에 한 벌만 존재, 디자인 토큰(shadcn/ui 기반 + 브랜드 색) 파일 하나로 host·remote 전체 스타일 통일',
        ],
      },
      {
        title: 'CI 변경분 빌드 · 배포 — 캐시 적중 시 타입 검사 10초 → 2초 · 빌드 3초 → 1초',
        bullets: [
          '매번 6개 앱을 전부 빌드하던 원인(체크아웃마다 빌드 캐시 삭제)을 로그로 찾아 캐시 위치를 고정',
          '빌드 결과물을 배포본과 비교해 바뀐 host·remote만 원자적으로 교체, 변경 없으면 배포 생략, 배포 후 첫 화면·manifest·캐시 헤더 자동 확인',
        ],
      },
    ],
  },
  {
    id: 'new-projects',
    name: '신규 프로젝트 표준 구축',
    alias: '전자예진 웹앱 · 회사 소개 홈페이지 · 통합 어드민',
    kind: 'company',
    service:
      '전자예진 = 접종 현장 키오스크에서 접종자가 문진표를 미리 작성하고 의사가 그 문진을 보고 예진하는 웹앱 / 홈페이지 = 회사 소개 / 통합 어드민 = 회사 전체 서비스를 한곳에서 관리하는 사내 어드민',
    period: '2026.07 — 현재',
    role: '전자예진 — 모노레포 설계부터 배포 인프라까지 단독 구축 / 홈페이지 — PR 검증·운영 배포 CI 구축 / 통합 어드민 — 아키텍처 결정·초기 세팅',
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Zod', 'react-hook-form', 'Jotai', 'TanStack Query', 'Turborepo', 'pnpm', 'NGINX', "Let's Encrypt"],
    highlights: [
      {
        title: '아키텍처 결정 · 모노레포 · 배포 인프라',
        bullets: [
          '(통합 어드민) Turbo vs Module Federation의 조합 시점(빌드타임 vs 런타임)·유지 비용을 비교해 팀 규모(4명)에 맞는 Turbo 모노레포로 결정, 근거를 문서로 팀에 공유 (정리 글: 「packages는 같은데 dist가 다르다는 걸 처음 이해한 날」)',
          '(전자예진) pnpm workspace + Turborepo 역할별 패키지 설계(로컬 타입체크는 Turbo inputs 기준 캐시로 변경 없는 패키지 건너뜀), GitHub Actions(PR 검증·개발·운영 배포) 구축, nginx 설정으로 빌드 결과 서빙 + certbot(webroot) 인증서 발급으로 HTTPS·80→443 리다이렉트 적용 → 웹서버·인증서까지 직접 맡아 초기 인프라 병목 해소',
          '(전자예진) 공용 lib에 설정·API·인증·엔드포인트·상태관리·i18n(10개 로케일) 구성, tsconfig Path Alias·Tailwind 디자인 토큰 공용 설정, 로그인은 Zod + react-hook-form 입력 검증 · React Query 요청 · Jotai 토큰 저장으로 재방문 자동 로그인',
          '(홈페이지) PR 검증은 공통 설정·락 파일이 바뀌면 전체 검사, 그 외에는 바뀐 패키지와 그 패키지를 가져다 쓰는 패키지만 검사(turbo --filter="...[base]")해 CI 시간 단축',
        ],
      },
    ],
  },
  {
    id: 'miranda',
    name: '미란다',
    alias: 'Flutter 현장 앱',
    kind: 'company',
    service: '접종 현장 태블릿용 백신 관리·알림 앱',
    period: '2024.02 — 현재',
    stack: ['Flutter', 'Dart', 'GitHub Actions', 'Google Drive API'],
    highlights: [
      {
        title: '스토어 심사 없이 업데이트하는 OTA 배포 파이프라인',
        bullets: [
          '버전 태그 push → APK·AAB·version.json 자동 빌드·업로드, 앱이 버전을 비교해 앱 안 업데이트 버튼으로 설치하는 OTA 배포 파이프라인 구축, Drive 파일 ID를 유지해 다운로드 주소 고정 (Android, 스토어 심사 없이 현장 배포)',
        ],
      },
    ],
  },
  {
    id: 'agent-dashboard',
    name: 'Agent Dashboard',
    alias: 'AI 코딩 세션 관리 도구 · 오픈소스',
    kind: 'side',
    service: '여러 AI 코딩 세션을 한 화면에서 보는 로컬 대시보드 (npm 배포 · 팀 공유)',
    period: '2026.11 — 현재',
    stack: ['Node.js', 'TypeScript', 'npm'],
    links: [{ label: 'GitHub', href: 'https://github.com/Yun7420/agent-dashboard' }],
    highlights: [
      {
        title: '불편을 도구로',
        bullets: [
          'AI 코딩 도구를 여러 세션 동시에 쓰며 「어떤 세션이 멈췄는지 창마다 열어 봐야 하는」 불편을 한 화면에서 보는 대시보드로 기획, AI 코딩 에이전트와 함께 구현해 npx 한 줄 설치로 npm 출시 → 팀원에게 공유',
          '로컬 서버라도 외부 명령이 들어오지 않도록 루프백 전용 접속, Host·Origin 검사, 토큰 기반 로그인 쿠키, 클릭재킹 차단 등 보안 요구를 직접 설계',
        ],
      },
    ],
  },
  {
    id: 'gadomung',
    name: '가도돼멍',
    alias: '반려동물 동반 장소·펫 캠핑 탐색 서비스',
    kind: 'side',
    service: '운영 중 · 2026 관광데이터 활용 공모전 (팀 프로젝트)',
    period: '2026.07 — 현재',
    role: '사용자 웹앱·관리자 콘솔 프론트엔드 기능 개발 담당 (팀 프로젝트)',
    stack: ['React 19', 'TypeScript', 'Vite', 'Turborepo', 'TanStack Query', 'Zustand', 'Kakao Maps', 'orval', 'OpenAPI'],
    links: [{ label: '서비스', href: 'https://gadomung.kr' }],
    highlights: [
      {
        title: 'API 연동 계층 · 지도',
        bullets: [
          'OpenAPI → orval 생성 → 후처리 스크립트로 한 도메인만 쓰는 타입은 도메인에, 공유 타입은 공용으로 분리, 생성 코드를 감싸 응답 공통 껍데기를 벗기고 이름을 정리하는 도메인 래퍼 설계 → 공용 타입 위치가 바뀌는 스펙 변경에도 래퍼 import 1곳만 수정(화면·스토어 9개 파일 수정 0)',
          'Kakao Maps SDK를 ref로 제어해 지도는 한 번만 만들고 장소가 바뀌면 마커만 다시 그리는 구조에 마커 클러스터링·상황별 핀 아이콘 추가, 버튼 → 지도 명령(현재 위치·확대/축소)은 props 대신 Zustand 구독으로 전달',
        ],
      },
    ],
  },
]
