import type { Note } from './types'
import alias from './code/project-foundation.1.txt?raw'
import i18n from './code/project-foundation.2.txt?raw'
import tokens from './code/project-foundation.3.txt?raw'
import legacy from './code/project-foundation.4.txt?raw'

export const projectFoundation: Note = {
  id: 'project-foundation',
  project: '신규 프로젝트 표준 구축',
  title: '프로젝트 기반 세팅 — Path Alias · i18n · 디자인 토큰을 처음부터 직접',
  oneLine: '이전 제품에서 쓰던 방식을 신규 프로젝트 두 곳(전자예진 · 핌스)에서 처음부터 세팅. 전자예진은 사내 디자인 시스템과 토큰 이름을 맞춰 컴포넌트를 그대로 옮길 수 있게, 핌스는 토큰 파일 하나로 remote 전체를 통일. 별칭은 프로젝트 성격에 따라 tsconfig paths 와 워크스페이스 패키지 이름으로 다르게.',
  period: '2026.07 – 2026.11',
  problem: [
    '새 저장소마다 import 경로 · 다국어 · 디자인 토큰을 어떻게 둘지 처음에 정해야 뒤의 모든 화면이 같은 모양이 된다.',
    '이전 제품(빔스)의 세팅은 동료가 조금 고치면 마지막 수정자로 덮여 git만으로는 누가 만들었는지 안 보인다. 신규 두 저장소는 처음부터 직접.',
  ],
  options: [
    { name: '별칭: tsconfig paths', summary: '앱마다 같은 별칭(components/* · features/*), 공용 lib도 이름으로. 단일 앱 저장소에 맞다.', chosen: true },
    { name: '별칭: 워크스페이스 패키지 이름', summary: 'import 이름 = MF shared 이름 → singleton 설정이 단순. MF 모노레포에 맞다.', chosen: true },
    { name: '토큰: 이전 제품 값 복사', summary: '이름이 다르면 컴포넌트를 옮길 때 다 바꿔야 한다.' },
    { name: '토큰: 당시 빔스 디자인 시스템 패키지와 같은 이름', summary: '두 프로젝트 사이에서 컴포넌트를 그대로 복사할 수 있다.', chosen: true },
  ],
  steps: [
    '전자예진 Path Alias: base tsconfig를 extends하고 paths에 components/* · features/* · utils/* + 공용 lib(api · auth · i18n)를 이름으로. 핌스는 @app/ui · @app/api 같은 패키지 이름으로 import해 MF shared 이름과 일치.',
    '전자예진 i18n: 사용자 웹과 같은 10개 언어 목록 · 같은 구조(초기화 · 저장 · 변경 구독). 핌스 i18n: host가 initI18n을 한 번만 부르고 remote는 singleton으로 같은 인스턴스(isInitialized 가드).',
    '전자예진 토큰: Tailwind base config에 당시 빔스 디자인 시스템 패키지와 같은 토큰 이름(ds-p1 · ds-t1 · ds-h1 · ds-sm …). 주석에 의도를 남겼다. 핌스 토큰: shadcn/ui neutral + 브랜드 에메랄드(oklch) tokens.css 하나를 host · remote가 모두 import.',
    '출발점은 빔스 styled-components 시절의 COLORS · TYPOGRAPHY 토큰 → Tailwind 마이그레이션 → 신규 프로젝트에선 처음부터 토큰 세팅.',
  ],
  blocks: [
    { title: 'Path Alias — tsconfig paths vs 패키지 이름', lang: 'json', source: alias, note: '프로젝트 성격(단일 앱 vs MF)에 따라 다른 선택.' },
    { title: 'i18n — 전자예진 · 핌스', lang: 'ts', source: i18n, note: '핌스의 isInitialized 가드가 remote 중복 초기화를 막는다.' },
    { title: '디자인 토큰 — Tailwind 토큰 · tokens.css', lang: 'text', source: tokens, note: '이름을 맞추는 이유를 주석에 적어 두면 다음 사람이 이름을 바꾸지 않는다.' },
    { title: '출발점 — 이전 제품의 토큰(styled-components)', lang: 'ts', source: legacy, note: '값은 바뀌어도 「이름 하나로 글자 스타일」이라는 생각은 이어졌다.' },
  ],
  points: [
    '별칭 전략은 번들 구조를 따른다. MF면 패키지 이름, 아니면 paths.',
    '토큰 이름을 맞추면 컴포넌트가 이식 가능해진다. 값이 아니라 이름이 계약이다.',
    'i18n 인스턴스가 하나여야 언어 전환이 전체에 걸린다. MF에선 singleton + 초기화 가드.',
  ],
  limits: [
    '전자예진과 핌스의 토큰 이름 체계가 다르다(ds-* Tailwind vs shadcn 변수). 이후 핌스는 사내 디자인 시스템(ds-runtime-load 노트)으로 전환해 운영에 적용했다.',
    '빔스 토큰 원본은 저장소 이관 커밋에 묻혀 git 작성자가 안 보인다. 신규 두 저장소 커밋은 전부 본인.',
  ],
  questions: [
    { q: '핌스는 왜 tsconfig paths를 안 썼나?', a: 'MF shared에 등록하는 이름과 import 이름이 같아야 singleton 설정이 단순하다. 워크스페이스 패키지 이름으로 import하면 그게 된다.' },
    { q: '토큰 이름을 왜 다른 프로젝트와 맞췄나?', a: '컴포넌트를 두 프로젝트 사이에서 그대로 복사하려고. 이름이 다르면 옮길 때마다 클래스를 다 바꿔야 한다.' },
  ],
  related: ['mf-runtime-remotes', 'i18n-lazy', 'i18n-locales', 'feature-folder', 'ds-runtime-load'],
}
