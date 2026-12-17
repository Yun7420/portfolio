import type { Note } from './types'
import flow from './code/ci-changed-units.1.txt?raw'
import sync from './code/ci-changed-units.2.txt?raw'
import workflow from './code/ci-changed-units.3.txt?raw'

export const ciChangedUnits: Note = {
  id: 'ci-changed-units',
  project: 'PV-IMS (핌스)',
  title: 'CI 변경분 빌드 · 배포 — 캐시 위치 고정과 결과물 비교로 바뀐 host · remote만 교체',
  oneLine: 'MF로 나눴는데 CI는 매번 6개 전부 빌드하던 원인(체크아웃마다 .turbo 삭제)을 로그로 찾아 캐시를 작업 폴더 밖에 고정. 배포는 결과물을 배포본과 diff해 바뀐 단위만 원자적으로 교체하고, 변경이 없으면 백업도 배포도 생략. 캐시 적중 시 타입 검사 10초 → 2초, 빌드 3초 → 1초.',
  period: '2026.11',
  problem: [
    'remote 5 + host로 나눴지만 CI(self-hosted 러너)가 매번 6개 전부 빌드하고 배포 경로를 통째로 지운 뒤 복사했다. MF의 「각자 빌드·배포」 장점이 없었다.',
    '로컬에선 .turbo/cache가 남아 바뀐 것만 빌드됐기 때문에 몰랐다. CI 로그의 "Cached: 0 cached"로 발견했다. 원인은 actions/checkout이 매번 git clean으로 gitignore된 .turbo/를 지우는 것.',
  ],
  options: [
    { name: 'turbo --affected (git diff 기준)', summary: '기준 커밋 관리 필요. 배포 실패·건너뛰기 때 누락. 간접 의존(packages/ui) 판단이 까다롭다.' },
    { name: 'turbo 원격 캐시(외부 서비스)', summary: '러너 1대라 과하다.' },
    { name: '로컬 캐시를 작업 폴더 밖에 고정', summary: '설정 한 줄. 입력 해시 기반이라 판단이 정확하다.', chosen: true },
    { name: '결과물(dist)을 배포본과 내용 비교', summary: '소스가 아니라 결과로 판단 → 상태 관리가 필요 없다.', chosen: true },
  ],
  steps: [
    'TURBO_CACHE_DIR를 홈 아래 고정 경로로. 2주 넘게 안 쓴 캐시 파일은 지운다(turbo는 로컬 캐시를 스스로 비우지 않는다).',
    'turbo 원리: task 해시가 같으면 빌드 대신 캐시에서 outputs(dist/**) 복원. 해시 입력 = 패키지의 git 추적 파일 + 의존 task 해시 + lockfile + turbo.json env + globalDependencies. strict env 모드라 turbo.json에 없는 환경변수는 빌드에 전달되지 않아 「다른 값으로 빌드됐는데 캐시 적중」이 구조적으로 불가능하다.',
    'pnpm build --summarize + Build summary 단계가 .turbo/runs/*.json을 읽어 패키지별 「캐시 / 새로 빌드」 표를 실행 요약에 남긴다. 이 표가 이력서 수치의 근거다.',
    'sync.sh: host(remotes/ 제외)와 remote 5개를 diff -rq로 비교. --check면 바뀔 단위만 출력, 비어 있으면 백업·배포 모두 건너뛴다(예전엔 바뀐 게 없어도 백업 → 최근 3개가 의미 없는 복사본으로 밀렸다).',
    'remote 교체는 원자적. cp → x.new, mv x → x.old, mv x.new → x, rm x.old. 같은 디스크 안 rename은 순간이라 반쯤 복사된 remote가 보이는 순간이 없다. host는 해시 파일 먼저, index.html 마지막.',
    '검증. 로컬에서 CI와 같은 순서로 1회차 6개 빌드 → dist 지우고 2회차 6/6 캐시 복원 0.26초. settings 주석만 추가 → settings만 재빌드, 압축 결과가 같아 「바뀐 것 없음」 배포 생략. 문구 변경 → remote:settings만 교체. 가짜 폴더 시나리오 5종 통과.',
    '실제 CI(같은 커밋 두 번): 1회차 빌드 0/6 캐시 3초 · 타입 검사 0/12 10초 → 2회차 빌드 6/6 캐시 1초 · 타입 검사 12/12 캐시 2초, 두 번 모두 배포 생략.',
  ],
  blocks: [
    { title: '문제 · 선택지 · 흐름 · 실제 결과', lang: 'text', source: flow, note: '발견은 로그 한 줄("Cached: 0 cached")에서 시작했다.' },
    { title: 'deploy/sync.sh — 전체', lang: 'text', source: sync, note: '작업 중 잡은 버그 둘. bash 3.2 + set -u에서 빈 배열, find -delete가 -prune을 무시.' },
    { title: 'deploy.reusable.yml — 캐시 고정 ~ 배포', lang: 'text', source: workflow, note: '「바뀐 것 없음」이면 백업도 만들지 않는다.' },
  ],
  points: [
    '빌드는 해시로, 배포는 결과물 diff로. 둘 다 상태(기준 커밋)를 관리하지 않는다.',
    '원자적 교체의 순서. remote는 rename 한 번, host는 index.html을 마지막에. 새 index.html이 없는 JS를 가리키는 순간을 없앤다.',
    '증거를 CI 요약에 남긴다. 「캐시 / 새로 빌드」 표가 있어야 수치를 말할 수 있다.',
  ],
  limits: [
    'remote 교체 순간 옛 청크가 바로 지워진다. 화면을 열어 둔 사용자가 아직 안 받은 옛 lazy 청크를 요청하면 404(새로고침으로 해결). 개선안: remote별 버전 폴더 + remotes.json만 교체(롤백도 쉬워진다).',
    'lint · test는 여전히 매번 전체(28초 · 27초). typecheck는 turbo task라 캐시 효과가 있다.',
    '캐시가 러너 1대 로컬 디스크. 러너 교체·디스크 정리 시 첫 실행은 전체 빌드.',
  ],
  questions: [
    { q: 'git diff로 바뀐 폴더를 보면 되지 않나?', a: '간접 의존(공용 ui 패키지)을 놓치기 쉽고, 배포를 건너뛰면 기준 커밋이 꼬인다. 해시·결과물 비교는 상태 관리가 필요 없다.' },
    { q: 'rsync를 쓰면?', a: '바뀐 파일만 옮기긴 하지만 remote 단위 원자적 교체와 「바뀐 게 없으면 백업까지 건너뛰기」는 따로 처리해야 한다. 서버에 rsync가 있는지 확인하지 않은 것도 솔직한 이유다.' },
    { q: '캐시가 잘못 맞으면?', a: 'strict env 모드 + lockfile 해시로 입력이 다르면 해시가 달라진다. 환경변수가 바뀌었는데 캐시가 맞는 경우는 구조적으로 없다.' },
    { q: 'MF인데 왜 처음엔 전체 빌드였나?', a: '로컬은 캐시가 남아 몰랐고 CI는 매번 깨끗한 체크아웃이었다. 로그(Cached 0)로 발견했다.' },
  ],
  cases: ['mf'],
  related: ['mf-runtime-remotes', 'reusable-deploy', 'pr-ci-filter'],
}
