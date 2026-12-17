import type { Note } from './types'
import flow from './code/pr-ci-filter.1.txt?raw'
import yml from './code/pr-ci-filter.2.txt?raw'

export const prCiFilter: Note = {
  id: 'pr-ci-filter',
  project: '신규 프로젝트 표준 구축',
  title: 'PR 검사 — 공통 설정이 바뀌면 전체, 아니면 바뀐 패키지와 그걸 쓰는 패키지만',
  oneLine: '회사 홈페이지 모노레포. 락 파일·tsconfig·eslint 같은 공통 파일이 바뀌면 전체 lint·tsc, 그 외에는 turbo --filter="...[base]"로 바뀐 패키지와 의존하는 패키지만 검사. 같은 PR에 새 push가 오면 이전 검사는 취소.',
  period: '2026.07',
  problem: [
    '패키지가 여럿인 저장소에서 PR마다 전체 lint · tsc를 돌리면 한 줄 수정에도 전부 다시 검사한다.',
    'turbo --filter로 바뀐 패키지만 고르면, 락 파일·tsconfig·eslint 설정처럼 특정 패키지에 속하지 않는 파일이 바뀌었을 때 turbo가 「바뀐 패키지 없음」으로 봐서 검사가 통째로 빠질 수 있다.',
  ],
  options: [
    { name: '항상 전체 검사', summary: '안전하지만 느리다.' },
    { name: '항상 --filter', summary: '공통 파일 변경을 놓친다.' },
    { name: '공통 파일 패턴이면 전체, 아니면 --filter', summary: '정규식 한 줄로 구멍을 막는다.', chosen: true },
  ],
  steps: [
    'checkout fetch-depth 0. base와 비교하려면 전체 이력이 필요하다.',
    'git diff --name-only BASE HEAD를 공통 파일 패턴(lockfile · workspace · 루트 package.json · turbo.json · tsconfig · eslint · .npmrc · .github/workflows/)과 대조 → run_all 출력.',
    'run_all이면 pnpm lint / pnpm tsc:check 전체. 아니면 turbo run lint --filter="...[BASE]" / tsc:check --filter="...[BASE]".',
    '--filter="...[BASE]": [BASE]는 base 이후 파일이 바뀐 패키지, 앞의 ...은 그 패키지를 의존하는 패키지까지. 공용 lib가 바뀌면 그걸 쓰는 앱도 검사된다.',
    'concurrency: 같은 PR 번호 그룹, cancel-in-progress true. 새 push가 오면 이전 검사는 취소(검사는 최신만). 배포 워크플로는 반대로 false(배포는 끝까지).',
  ],
  blocks: [
    { title: '흐름 — 분기 판단과 --filter 의미', lang: 'text', source: flow, note: '...이 앞에 붙는지 뒤에 붙는지로 「의존하는 쪽」과 「의존받는 쪽」이 갈린다.' },
    { title: 'pr-ci.yml — 전체', lang: 'text', source: yml, note: 'PATTERN 한 줄이 전체 검사 분기의 전부다.' },
  ],
  points: [
    '도구(turbo)의 사각지대를 아는 것이 핵심. 패키지에 속하지 않는 파일은 필터가 못 본다.',
    '...[BASE] 방향. 바뀐 패키지를 쓰는 쪽까지 검사해야 공용 코드 변경이 안전하다.',
    '검사는 취소, 배포는 완주. concurrency 설정이 워크플로 성격에 따라 반대다.',
  ],
  limits: [
    '같은 구조의 다른 저장소(전자예진)에는 이 분기를 적용하지 않았다. 그쪽 PR 검사는 전체.',
    '러너에 turbo 캐시가 유지되지 않으면 --filter로 고른 패키지는 매번 새로 검사한다. 캐시 고정은 다음 프로젝트(ci-changed-units 노트)에서 했다.',
  ],
  questions: [
    { q: '왜 전체 검사 분기가 따로 있나?', a: '락 파일 · tsconfig · eslint 설정은 특정 패키지에 속하지 않아 turbo가 「바뀐 패키지 없음」으로 볼 수 있다. 검사가 통째로 빠지는 구멍을 정규식으로 막았다.' },
    { q: '--filter="...[base]"의 ...은 무엇인가?', a: '바뀐 패키지를 의존하는 패키지까지 포함한다는 뜻이다. 공용 lib가 바뀌면 그걸 쓰는 앱도 같이 검사된다.' },
  ],
  related: ['reusable-deploy', 'ci-changed-units'],
}
