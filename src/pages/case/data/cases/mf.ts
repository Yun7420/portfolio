import type { CaseStudy } from './types'

export const mf: CaseStudy = {
  id: 'mf',
  project: 'PV-IMS (핌스)',
  title: 'Module Federation 모노레포 · 변경분 배포',
  oneLine: '같은 질문에 다른 답 — 4명 팀의 어드민은 Turbo, 업무 단위로 나뉘는 시스템은 Module Federation',
  period: '2026.11',
  kpis: [
    { label: '구조', after: 'host 1 + remote 5', hint: '업무 단위로 각자 빌드·배포' },
    { label: 'remote 빌드', after: '1초 이내' },
    { label: 'CI 타입 검사 (캐시 적중)', before: '10초', after: '2초' },
    { label: 'CI 빌드 (캐시 적중)', before: '3초', after: '1초' },
  ],
  problem: [
    '앞서 통합 어드민에서는 Module Federation이 4명 팀에 오버스펙이라 판단해 Turbo 모노레포를 골랐습니다. 이번 시스템은 업무(대시보드·재고·이상반응 등)마다 화면 묶음이 뚜렷하고, 묶음별로 따로 배포할 일이 많았습니다.',
    '배포 단위가 업무별로 나뉘는 구조라면, 한 묶음을 고칠 때마다 전체를 다시 빌드·배포하는 비용이 계속 쌓입니다.',
  ],
  options: [
    {
      name: 'Turbo 모노레포 (빌드타임 조합)',
      summary: '통합 어드민에서 고른 방식',
      pros: ['세팅·유지 비용이 작음', '타입·의존성 관리가 단순'],
      cons: ['한 화면을 고쳐도 앱 전체 배포'],
    },
    {
      name: 'Module Federation (런타임 조합)',
      summary: '업무별 remote를 각자 배포',
      pros: ['바뀐 remote만 배포', 'host 재빌드 없이 remote 교체'],
      cons: ['공유 의존성·계약 관리 필요', '초기 세팅 비용'],
      chosen: true,
    },
  ],
  flow: {
    caption: 'host는 remote 코드를 import 하지 않고, 실행할 때 주소 목록을 읽어 불러옵니다.',
    steps: [
      { title: 'host', detail: '레이아웃·라우터·테마·언어만. remote를 import 하지 않음', tone: 'muted' },
      { title: '주소 목록 (런타임)', detail: '배포 환경별 목록 파일을 읽어 remote 등록' },
      { title: 'remote 5', detail: '업무별 메뉴·라우트를 내보내고 각자 빌드' },
      { title: '공용 패키지 singleton', detail: '상태·API 클라이언트·i18n은 앱 전체에 한 벌', tone: 'brand' },
      { title: '변경분 배포', detail: '결과물을 배포본과 비교해 바뀐 단위만 원자적으로 교체' },
    ],
  },
  code: {
    title: '런타임에 remote 등록 + 바뀐 것만 교체 (패턴 예시)',
    lang: 'ts',
    note: '실제 서비스 코드가 아니라, 같은 패턴을 설명하려고 새로 쓴 예시입니다. 주소·경로는 가상의 값입니다.',
    source: `// host: 빌드 결과에 remote 주소를 굽지 않는다 → remote가 바뀌어도 host는 그대로
import { init, loadRemote } from '@module-federation/enhanced/runtime'

type RemoteEntry = { name: string; entry: string }

export async function bootRemotes() {
  const list: RemoteEntry[] = await fetch('/remotes.json', { cache: 'no-store' }).then((r) => r.json())
  init({ name: 'host', remotes: list })
}

export const loadModule = (name: string) => loadRemote<RemoteModule>(\`\${name}/module\`)

/* 배포 (셸 의사코드)
 * for unit in host remote-a remote-b ...:
 *   if diff -rq out/$unit live/$unit: continue        # 같으면 건너뜀
 *   cp -r out/$unit live/.$unit.next                   # 옆에 새로 만든 뒤
 *   mv live/$unit live/.$unit.prev && mv live/.$unit.next live/$unit   # 이름만 바꿔 끼움
 * host는 해시 붙은 파일을 먼저, index.html 을 마지막에 → 없는 파일을 가리키는 순간이 없다
 */`,
  },
  charts: [
    {
      kind: 'bars',
      title: 'CI 타입 검사 (캐시 적중 시)',
      unit: '초',
      lowerIsBetter: true,
      items: [
        { label: '전', value: 10, display: '10초', stage: 'before' },
        { label: '후', value: 2, display: '2초', stage: 'after' },
      ],
    },
    {
      kind: 'bars',
      title: 'CI 빌드 (캐시 적중 시)',
      unit: '초',
      lowerIsBetter: true,
      items: [
        { label: '전', value: 3, display: '3초', stage: 'before' },
        { label: '후', value: 1, display: '1초', stage: 'after' },
      ],
    },
  ],
  conditions: [
    'GitHub Actions 실행 기록의 단계별 소요 시간 기준',
    '원인: 체크아웃 단계가 빌드 캐시 폴더를 지워 매번 6개 앱을 전부 빌드 → 캐시 위치를 체크아웃 영향 밖으로 고정',
    '캐시가 적중했을 때의 값 (의존성·설정이 바뀌면 전체 빌드)',
  ],
  limits: [
    'remote끼리 공유하는 의존성 버전이 어긋나면 런타임에 문제가 납니다. 공유 목록과 버전 고정을 한 곳에서 관리하는 규칙으로 막고 있습니다.',
    '같은 판단을 다른 팀 규모에 그대로 쓰면 안 됩니다. 통합 어드민에서 Turbo를 고른 이유와 이번에 MF를 고른 이유가 다른 것처럼, 배포 단위와 팀 규모를 먼저 봅니다.',
  ],
  questions: [
    {
      q: '예전엔 MF가 오버스펙이라더니 왜 이번엔 썼나요?',
      a: '통합 어드민은 4명이 한 앱을 함께 배포해 MF가 아끼는 것(일부 재빌드)보다 비용이 컸습니다. 이번 시스템은 업무 묶음별로 배포가 갈려서, 바뀐 remote만 배포하는 이점이 비용보다 컸습니다. 도구가 아니라 배포 단위로 판단했습니다.',
    },
  ],
}
