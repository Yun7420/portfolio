import type { Note } from './types'
import tree from './code/mf-runtime-remotes.1.txt?raw'
import config from './code/mf-runtime-remotes.2.txt?raw'
import registry from './code/mf-runtime-remotes.3.txt?raw'
import checks from './code/mf-runtime-remotes.4.txt?raw'

export const mfRuntimeRemotes: Note = {
  id: 'mf-runtime-remotes',
  project: 'PV-IMS (핌스)',
  title: 'Module Federation 모노레포 — remote 주소는 런타임 파일로, 공용 패키지는 singleton 한 벌',
  oneLine: 'host 1 + 사이드바 그룹 remote 5. host는 remote를 빌드에 넣지 않고 실행 때 remotes.json을 읽어 등록한다. 상태·API 클라이언트·i18n은 shared singleton이라 앱 전체에 한 벌. 설치된 실제 버전을 requiredVersion으로 넣어 런타임 버전 불일치를 잡는다.',
  period: '2026.11',
  problem: [
    '메뉴 그룹이 계속 커질 제품. 전체를 한 번에 빌드·배포하면 작은 수정에도 전부 다시 나간다. 이전 제품(빔스)에서는 API 코드는 한 곳이어도 remote마다 번들에 사본이 실려, 토큰 재발급 single-flight가 remote 안에서만 묶이고 remote 사이에는 따로 돌 수 있었다.',
    'remote 주소를 host 빌드에 넣으면 remote를 따로 배포하거나 롤백할 때 host를 다시 빌드해야 한다. 환경(개발·운영·구축형)마다 host 빌드가 따로 필요하다.',
    'MF shared 버전이 어긋나면 빌드는 통과하고 런타임에서 깨진다. package.json에 catalog: / workspace:*로 적혀 있어 MF가 버전을 읽지 못한다.',
  ],
  options: [
    { name: 'Turbo 모노레포만 (이전 프로젝트 결정)', summary: '팀 4명 · 화면이 적은 제품(통합 어드민 · 홈페이지)에선 충분. 부분 배포는 안 된다.' },
    { name: 'Module Federation — 배포를 나누는 도구로', summary: '따로 빌드한 걸 한 화면에 합친다. 비용(버전·캐시·배포 구조)은 규칙으로 미리 막는다.', chosen: true },
    { name: '번들러: webpack / Vite 플러그인 / Rsbuild(Rspack)', summary: 'MF 2.0을 만든 팀의 Rust 번들러. webpack 호환. remote 하나 빌드 1초 안.', chosen: true },
  ],
  steps: [
    'remote = 페이지가 아니라 사이드바 그룹(5개). 각자 { menu, routes }를 expose하고, host는 /<basePath>/*만 안다. 페이지 추가 시 host 수정 없음.',
    'host는 remotes: {}로 빌드. 실행 때 /remotes.json을 no-store로 읽어 registerRemotes → 메뉴 진입 때 loadRemote. 환경별 주소는 코드가 아니라 이 파일만 교체.',
    '공용 패키지(ui · api · store · i18n)는 MF remote가 아니라 shared singleton. atom · QueryClient · i18n · axios 인스턴스가 앱 전체에 한 벌 → 토큰 재발급도 1회.',
    'catalog로 버전 단일 고정 + 빌드 때 node_modules의 실제 버전을 읽어 requiredVersion에. 각 remote는 실제로 import하는 것만 package.json에 적으면 shared가 자동으로 잡힌다.',
    'host → remote, remote → remote import는 ESLint로 차단. host package.json에 remote를 workspace:*로 넣는 순간 빌드 의존이 생겨 MF 의미가 사라진다.',
    'remote 실패 격리. RemoteErrorBoundary + Suspense. 하나가 깨져도 레이아웃·다른 remote는 동작, 「다시 시도」 때 실패한 Promise는 캐시에서 빠져 있어 다시 받는다.',
    '배포 버그 2건을 재발 방지 장치로. ① 하위 주소 새로고침 빈 화면(host script 상대 경로) → assetPrefix 규칙 + 배포 전 검사. ② 두 번째 배포부터 remote 404(manifest가 30일 캐시) → nginx 규칙 수정 + 배포 후 no-cache 검사.',
  ],
  blocks: [
    { title: '구조 — 저장소 트리와 실행 흐름', lang: 'text', source: tree, note: 'packages/*는 MF remote가 아니다. 코드는 각 빌드에 들어가되 런타임엔 singleton으로 한 벌.' },
    { title: 'rsbuild.ts — shared 자동 선언 · 공통 설정 · remote 5줄', lang: 'ts', source: config, note: '설치된 것만 shared로. remote가 안 쓰는 라이브러리를 적으면 그 업데이트 때 불필요한 재빌드가 생긴다.' },
    { title: 'registry.ts · contract.ts · remotes.json', lang: 'ts', source: registry, note: '실패한 Promise를 캐시에서 빼는 한 줄이 「다시 시도」를 가능하게 한다.' },
    { title: '배포 전 멈춤 · 배포 후 확인', lang: 'text', source: checks, note: '실제로 겪은 버그 2건이 그대로 검사 항목이 됐다.' },
  ],
  points: [
    'MF는 코드를 나누는 도구가 아니라 배포를 나누는 도구. 캐시 3종(빌드 캐시=turbo, 브라우저 캐시=파일명 해시, 부분 배포=MF) 중 마지막만 MF가 해 준다.',
    'remote 주소는 데이터(remotes.json)다. 빌드 1번, 배포 때 파일 교체. 구축형 환경도 파일만 추가.',
    'requiredVersion을 실제 설치 버전으로. catalog 문자열은 MF가 못 읽어서 빌드 시점에 읽어 넣는다.',
    '공용 패키지까지 singleton. 이전 제품의 「토큰 재발급 묶음이 remote 단위」 한계를 처음부터 없앴다.',
  ],
  limits: [
    'remoteEntry 추가 요청, shared 버전 관리, 배포·nginx가 remote 수만큼. 비용을 알고 「앞으로 커질 제품」이라 선택했다.',
    '「webpack 대비 5~10배」는 Rspack 공식 소개 기준. 직접 비교 측정은 없다. 우리 쪽 실측은 remote 하나 0.2~1초.',
    '배포 단위를 remote별로 나누는 CI는 뒤에 추가했다(ci-changed-units 노트). 처음엔 매번 전체 빌드·전체 복사였다.',
  ],
  questions: [
    { q: '이전 프로젝트에선 MF를 안 쓰기로 했는데 왜 여기선 썼나?', a: 'MF는 배포를 나누는 도구다. 통합 어드민 · 회사 홈페이지는 팀 4명 규모에 화면이 적어 turbo로 충분했다. 이 제품은 메뉴 그룹이 커질 제품이라 그룹 단위 독립 배포가 의미 있고, 대신 비용을 catalog · singleton · no-cache · 배포 검사로 미리 막았다.' },
    { q: 'remote끼리 React 버전이 다르면?', a: '빌드는 통과하고 런타임에 깨진다. 그래서 catalog로 한 곳에서 고정하고, 실제 설치 버전을 requiredVersion으로 넣어 런타임 검사가 되게 했다.' },
    { q: 'remote 하나가 죽으면?', a: 'ErrorBoundary가 그 영역만 「다시 시도」 화면으로 바꾸고 레이아웃·다른 remote는 그대로다. 실패한 Promise는 캐시에서 빠져 재시도가 실제로 다시 받는다.' },
  ],
  cases: ['mf'],
  related: ['ci-changed-units', 'token-refresh', 'i18n-locales', 'project-foundation'],
}
