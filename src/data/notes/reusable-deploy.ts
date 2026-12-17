import type { Note } from './types'
import structure from './code/reusable-deploy.1.txt?raw'
import workflows from './code/reusable-deploy.2.txt?raw'
import turbo from './code/reusable-deploy.3.txt?raw'

export const reusableDeploy: Note = {
  id: 'reusable-deploy',
  project: '신규 프로젝트 표준 구축',
  title: '모노레포 + 워크플로 4개 — 트리거만 다르고 배포 절차는 한 곳',
  oneLine: '전자예진 웹앱. pnpm workspace + Turborepo로 화면 패키지와 공용 lib를 한쪽 방향으로만 의존하게 설계. GitHub Actions는 PR 검사 1개 + 개발(main push) · 운영(release) 2개, 뒤의 둘이 재사용 워크플로 1개를 호출. 백업 3개 · 배포 후 200 확인.',
  period: '2026.07 – 2026.08',
  problem: [
    '새 프로젝트를 처음부터. 화면 패키지(관리자 · 문진표 · 홈 · 레이아웃 · 디자인 시스템)와 공용 lib(api · auth · i18n …)를 어떻게 나눌지, 의존이 꼬이지 않게 어떻게 막을지.',
    '개발 서버와 운영 서버 배포 절차를 두 벌 쓰면 한쪽만 고치는 실수가 생긴다. 배포 중 새 push가 오면 반쯤 바뀐 사이트가 될 수 있다. 「배포 성공」인데 사이트가 안 뜨는 경우를 워크플로가 모른다.',
  ],
  options: [
    { name: 'Turbo vs Module Federation', summary: '조합 시점(빌드타임 vs 런타임)과 유지 비용을 비교. 팀 4명 · 화면 적음 → Turbo 모노레포(통합 어드민 결정 때 비교해 근거를 문서로 팀 공유, 전자예진도 같은 방식).', chosen: true },
    { name: '배포: 워크플로마다 절차 복사', summary: '빠르지만 두 벌이 갈라진다.' },
    { name: '배포: workflow_call 재사용 1개 + 호출부 2개', summary: '다른 건 경로 · URL · 빌드 모드뿐.', chosen: true },
  ],
  steps: [
    'pnpm-workspace.yaml = packages/** + lib/**/*. 의존 방향은 한쪽으로만(admin → 문진표 → 홈 → 셸 → 디자인 시스템, api → auth → jotai). turbo.json build는 dependsOn ^build로 의존 패키지 먼저.',
    'lint · tsc:check는 inputs를 src/**와 tsconfig로 좁혀 소스가 그대로면 캐시에서 꺼낸다(README · 이미지만 바뀌면 다시 안 돈다).',
    'pr-ci.yml(PR → lint · tsc), ci.main.push.yml(main push → dev), ci.release.yml(release 발행 → prod, ref = 태그). 뒤의 둘은 deploy.reusable.yml을 호출.',
    'deploy.reusable.yml: 설치 → lint · tsc → 빌드(dev/prod 모드) → dist/index.html 확인 → 기존 배포본 타임스탬프 백업(최근 3개) → 비우고 복사 → nginx 사용자 권한 → 실제 URL 200 확인 → 작업 폴더 정리.',
    '배포 concurrency는 cancel-in-progress false(끝까지), PR 검사는 true(최신만).',
    '같은 서버에 nginx 설정 파일과 활성화 링크를 직접 만들고 certbot(webroot)으로 인증서를 발급해 HTTPS · 80→443 리다이렉트까지. 이미 돌고 있는 nginx를 멈추지 않으려고 webroot 방식.',
  ],
  blocks: [
    { title: '모노레포 구조 · 워크플로 4개 · 설계 포인트', lang: 'text', source: structure, note: '의존 화살표가 한쪽으로만 간다. 거꾸로 가는 import는 만들지 않는다.' },
    { title: '호출부 · deploy.reusable.yml (요약)', lang: 'text', source: workflows, note: '호출부 두 개의 차이는 with: 네 줄뿐.' },
    { title: 'turbo.json — inputs로 검사 캐시', lang: 'json', source: turbo, note: '소스가 그대로면 lint · typecheck가 다시 돌지 않는다.' },
  ],
  points: [
    '절차는 한 곳, 차이는 입력으로. workflow_call의 inputs 4개(target · deploy_path · backup_base · site_url)가 환경 차이의 전부다.',
    '배포 후 확인을 워크플로 안에. index.html 존재 + 실제 URL 200. 깨진 배포를 「성공」으로 끝내지 않는다.',
    '백업은 최근 3개. 디스크는 제한하고 복구는 폴더 복사 1번.',
  ],
  limits: [
    'PR 검사는 전체 검사다(홈페이지의 변경 분기 미적용). 롤백은 수동(백업 폴더 복사).',
    '러너에 turbo 캐시가 유지되지 않아 inputs 캐시 효과는 로컬에서만. 다음 프로젝트에서 캐시 위치를 고정했다.',
    'certbot 갱신 뒤 nginx 자동 reload 훅이 비어 있다. 갱신돼도 reload가 한동안 없으면 옛 인증서를 쓸 수 있다. 개선안은 deploy 훅에 reload 한 줄(서버 담당 결정 사항).',
  ],
  questions: [
    { q: '왜 Turbo 모노레포로 했나? (MF가 아니라)', a: '조합 시점이 다르다. Turbo는 빌드타임에 바뀐 것만 다시 빌드하고, MF는 따로 빌드한 걸 런타임에 합친다. 팀 4명 · 화면이 적은 프로젝트라 MF의 유지 비용(버전 · 배포 구조)이 더 컸다(비교 · 결정 문서는 통합 어드민 때 쓴 것). 뒤의 큰 제품에선 반대로 MF를 골랐다.' },
    { q: '배포는 왜 cancel-in-progress false인가?', a: '배포 중간에 끊기면 반쯤 바뀐 사이트가 된다. 검사는 최신만 의미 있으니 true, 배포는 끝까지 가야 하니 false.' },
    { q: 'certbot은 왜 webroot 방식인가?', a: '이미 돌고 있는 nginx를 멈추지 않고 acme-challenge 경로만 열어 발급한다. standalone은 80 포트를 잠시 비워야 한다. 갱신은 타이머가 자동으로 한다.' },
  ],
  related: ['pr-ci-filter', 'ci-changed-units', 'login-form-stack', 'project-foundation'],
}
