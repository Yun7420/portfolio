import type { Note } from './types'
import loader from './code/ds-runtime-load.1.txt?raw'
import layers from './code/ds-runtime-load.2.txt?raw'
import nginx from './code/ds-runtime-load.3.txt?raw'
import release from './code/ds-runtime-load.4.txt?raw'

export const dsRuntimeLoad: Note = {
  id: 'ds-runtime-load',
  project: '사내 디자인 시스템',
  title: '디자인 시스템을 빌드에 넣지 않고 실행할 때 불러오기 — DS 배포 1회로 제품 재배포 0회',
  oneLine: 'npm 패키지 대신 제품이 실행 시 DS 서버에서 CSS · JS를 받는다. CSS는 그리기 전에 기다리고 JS는 동적 로드. Cascade Layers로 제품 Tailwind와 우선순위를 고정. nginx는 DS 경로만 404 · no-cache · CORS를 분리. 운영은 Release 발행 → 번호별 보관.',
  period: '2026.12',
  problem: [
    'DS를 npm 패키지로 넣으면 제품마다 수정 · 빌드 · 배포를 반복해야 DS 변경이 반영된다. 제품이 5개로 늘면 그 비용이 5배.',
    'DS CSS가 런타임에 늦게 붙으면 제품 Tailwind 초기화(button 배경 투명 · 테두리 0)가 DS 모양을 지울 수 있다.',
    'DS 정적 서버에서 없는 파일이 SPA 폴백(index.html 200)으로 오면 nosniff에 막히고 원인이 안 보인다. location 안의 add_header가 상위 보안 헤더 상속을 끊는다.',
  ],
  options: [
    { name: 'npm 패키지', summary: '타입 · 오프라인에 유리. 제품마다 재배포. 뒤에 필요해지면 같은 패키지 구조로 등록을 더한다.' },
    { name: '실행 시 DS 서버에서 로드', summary: 'DS 배포 한 번 = 전 제품 반영. 단일 실패점이 생기지만 제품과 같은 인프라에 두어 줄인다.', chosen: true },
  ],
  steps: [
    '제품 로더: URL 동적 import(@vite-ignore)로 JS, link 태그로 CSS. CSS는 onload를 기다린 뒤 렌더(토큰 없이 그리면 색이 비어 깜빡인다), JS는 기다리지 않는다(키보드 · 팝오버는 첫 그림 뒤에 붙어도 된다). CSS 실패해도 resolve해 화면은 그린다.',
    '층 순서: 제품 globals.css에서 @layer theme, base, ds, components, utilities를 먼저 선언. DS CSS는 전부 @layer ds 안. 실제로 ds를 가장 낮게 뒀다가 버튼 배경이 사라져서 고쳤다.',
    'nginx: /dist/만 try_files $uri =404(SPA 폴백 제외) · expires off + no-cache(latest 주소는 해시를 못 붙이니 매번 확인) · CORS * · 보안 헤더 snippet을 location 안에서 다시 include. 404 응답에도 헤더가 붙어야 콘솔에 원인이 정확히 보인다.',
    '배포: 개발은 main push, 운영은 Release 발행. 태그 번호 = tokens · css · js 패키지 번호 확인 → 빌드 → _out/dist/latest + _out/dist/<버전> 조립 → rsync(이전 번호 폴더 보호, 주인 · 그룹 유지) → 배포 직후 자체 응답 확인. self-hosted 러너는 운영 전용 라벨.',
    '검증: 배포 직후 / · ds.css · js/index.js 200, Content-Type 정확, CORS 헤더, 없는 파일 404, 404 응답에도 보안 헤더. 개발 DS와 운영 DS의 ds.css diff. 제품 운영 빌드에 운영 DS 주소가 들어갔는지 산출물 검색.',
  ],
  blocks: [
    { title: '제품 로더 — CSS만 기다리고 JS는 동적', lang: 'ts', source: loader, note: '패키지 import였다면 번들에 박혀 DS를 바꿔도 제품이 그대로다.' },
    { title: 'Cascade Layers — Tailwind와 공존', lang: 'text', source: layers, note: '층 순서를 먼저 선언해 두면 CSS가 늦게 붙어도 우선순위는 고정된다.' },
    { title: 'nginx — DS 경로만 404 · no-cache · CORS', lang: 'text', source: nginx, note: '세 줄 모두 실제로 겪은 증상에서 나왔다.' },
    { title: '운영 배포 — Release 발행 · 번호별 보관', lang: 'text', source: release, note: 'Release는 태그 시점의 워크플로로 돈다. 워크플로를 고쳤으면 그 커밋에 태그.' },
  ],
  points: [
    '왜 CSS만 기다리나. 첫 그림의 색 · 크기가 CSS 변수에 달려 있고, JS는 상호작용이라 뒤에 붙어도 된다.',
    'no-cache는 매 로드 조건부 요청(304). latest 주소를 고정한 대가다. 트래픽이 크면 짧은 max-age 또는 버전 주소.',
    '번호별 보관이 롤백 경로. latest를 이전 번호로 되돌리는 것도 rsync 한 번.',
    'nginx 함정 둘은 일반 규칙이다. location 안 add_header는 상속을 끊고, SPA 폴백은 정적 자원 경로에서 빼야 한다.',
  ],
  limits: [
    '단일 실패점. DS 서버가 죽으면 전 제품 스타일이 빠진다. 제품과 같은 인프라에 두어 「DS만 죽는」 경우를 줄였고, 더 필요하면 제품 빌드에 최소 토큰만 예비로.',
    '브라우저 하한을 명시해야 한다(dialog · popover → Chrome 114+ · Safari 17+).',
    '타입 · 오프라인 · 외부 공개가 필요해지면 npm 등록을 더한다. 구조를 처음부터 패키지로 둔 이유.',
  ],
  questions: [
    { q: '왜 npm 패키지가 아니라 런타임 로드인가?', a: 'DS를 고칠 때마다 5개로 늘어날 제품을 매번 다시 빌드 · 배포하는 비용을 없애려고. 한 번 배포하면 전 제품에 반영된다. 대신 단일 실패점과 캐시 전략을 설계에 넣었다.' },
    { q: 'DS 서버가 죽으면?', a: 'CSS onerror에서도 resolve해 화면은 그린다(스타일 없이). 제품과 같은 인프라라 「DS만 죽는」 확률을 낮췄고, 다음 단계는 최소 토큰을 제품 빌드에 예비로 넣는 것.' },
    { q: '보안 헤더가 /dist/에서만 빠졌던 이유는?', a: 'nginx는 location 안에 add_header가 하나라도 있으면 상위 블록의 add_header를 상속하지 않는다. 그래서 location마다 보안 헤더 묶음을 다시 include했다.' },
  ],
  related: ['ds-framework-free', 'mf-runtime-remotes', 'project-foundation'],
  authorship: '컨벤션 통합 · 구조 · 배포 방식 결정 · 제품 적용 · 서버 설정 실행은 본인. 코드 초안은 AI 코딩 도구와 함께 작성하고 직접 검토 · 수정 · 커밋했다.',
}
