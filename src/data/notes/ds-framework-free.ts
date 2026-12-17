import type { Note } from './types'
import delegation from './code/ds-framework-free.1.txt?raw'
import wrapper from './code/ds-framework-free.2.txt?raw'
import theme from './code/ds-framework-free.3.txt?raw'
import bundle from './code/ds-framework-free.4.txt?raw'

export const dsFrameworkFree: Note = {
  id: 'ds-framework-free',
  project: '사내 디자인 시스템',
  title: '프레임워크 독립 디자인 시스템 — 문서 전체 이벤트 위임, 겉 API 그대로인 래퍼, 3층 토큰',
  oneLine: '두 제품이 같은 이름의 부품을 각자 다른 속으로 갖고 있고 속이 React 전용(Radix + cva)이라 Vue 제품에 못 가져가는 문제. 컨벤션 문서로 규칙을 먼저 합친 뒤 CSS 18종 · 순수 JS 11모듈 · 토큰 203개 · 테마 4종을 외부 의존 0으로 추출. 제품 래퍼는 겉 API를 유지해 화면 수정 0으로 23종 전환.',
  period: '2026.12',
  problem: [
    '통합 어드민과 핌스가 Button · Badge · Dialog 같은 부품 20여 개를 각자 구현. 이름은 같은데 속이 다르다.',
    '부품 속이 Radix + Tailwind + cva라 React 전용. Vue 기반 제품(안심예방접종 통합서비스 앱)에는 가져갈 수 없다.',
    '동작(포커스 트랩 · Esc · 바깥 클릭)을 요소마다 연결하면 React · Vue가 다시 그릴 때마다 재연결이 필요하다.',
  ],
  options: [
    { name: 'React 컴포넌트 라이브러리로 통합', summary: 'Vue 제품은 여전히 못 쓴다.' },
    { name: 'Web Components', summary: '프레임워크 독립이지만 SSR · 폼 · 스타일 경계 문제, 팀 학습 비용.' },
    { name: 'CSS 클래스 + data 속성 + 순수 JS(document 위임)', summary: 'HTML만 같으면 어느 프레임워크에서도 같은 모양 · 같은 동작. 제품은 얇은 래퍼만.', chosen: true },
  ],
  steps: [
    '컨벤션 문서 하나로 화면 규칙을 먼저 통합(간격 · 모서리 · 색 역할 · 모달 기준 화면). 코드보다 규칙이 먼저.',
    '토큰 3층: 팔레트(--ds-indigo-500) → 기본(--ds-color-primary) → 의미(--ds-button-bg). 제품은 기본 층만 쓰고, 테마는 기본 층만 바꾼다 → html data-ds-theme 하나로 브랜드 교체(어드민 indigo · 핌스 emerald). 대비 수치를 주석에 근거로.',
    '동작 JS: document에 pointerdown · click · keydown 한 번씩(캡처 단계). 비활성 요소 차단, 검색 지우기, 모달 열기 · 닫기, 배경 클릭(누른 곳과 뗀 곳이 모두 배경일 때만), Esc · 화살표 · Tab 순환. Radix가 하던 포커스 · Esc · 바깥 클릭은 브라우저 기본 dialog · popover 위에 직접 구현.',
    '제품 래퍼: 옛 variant 이름 → DS의 두 축(data-color × data-variant) 매핑 표. satisfies로 표 모양을 타입 검사. 화면 수백 곳의 <Badge variant="success">를 안 고치고 23종 전환.',
    'CSS 묶기: 번들러 없이 Node 표준 모듈 30줄로 @import를 재귀 인라인 → ds.css 한 파일. 풀리지 않은 import가 남으면 빌드 실패.',
    '검증: axe-core로 테마 4종 × 라이트 · 다크 8조합 위반 0. 명도 대비 4.22:1(< 4.5) 미달 1건을 전 조합 검사에서 찾아 수정, 두 제품 화면에도 같은 문제가 있던 것을 함께 확인. 부품 예시 페이지를 headless 브라우저로 데스크톱 · 휴대폰 두 폭에서 자리 · 키보드 · 바깥 클릭 · 포커스 복귀 확인.',
  ],
  blocks: [
    { title: 'init.js — document 위임', lang: 'js', source: delegation, note: '요소마다 연결하지 않아 React · Vue가 다시 그려도 재연결이 없다. 이게 프레임워크 독립의 핵심.' },
    { title: 'badge.tsx — 겉 API는 그대로, 속만 DS', lang: 'tsx', source: wrapper, note: '매핑 표 하나가 마이그레이션의 전부다.' },
    { title: 'themes/indigo.css — 의미 색만 바꾸기', lang: 'text', source: theme, note: '다크에서 500을 안 쓰는 이유가 숫자(3.4:1)로 적혀 있다.' },
    { title: 'bundle.mjs — 번들러 없이 CSS 한 파일', lang: 'js', source: bundle, note: '의존성 0 원칙을 빌드 스크립트에도.' },
  ],
  points: [
    'HTML이 계약이다. 클래스 하나 + data 속성이면 React든 Vue든 같은 부품.',
    '위임은 캡처 단계에. 비활성 요소 클릭을 프레임워크 핸들러보다 먼저 막는다.',
    'clearInput은 원래 setter로 값을 넣는다. React 제어 입력은 그래야 onChange가 불린다.',
    '테마는 기본 층만 바꾼다. 부품 CSS는 의미 층만 보니 테마가 늘어도 부품은 그대로.',
  ],
  limits: [
    '타입 지원이 약하다. React 래퍼 쪽에서 variant 타입을 주지만 DS 자체는 CSS · JS라 자동완성이 없다.',
    '브라우저 하한(dialog · popover). 구형 브라우저 지원이 필요한 제품은 폴리필이나 예외.',
    '깨는 변경은 옛 클래스 이름을 한동안 같이 남기고 CHANGELOG에 「래퍼 바꿀 때 할 일」. 예외는 번호를 붙여 기록하고 세 번이면 규칙 개정.',
  ],
  questions: [
    { q: '왜 Web Components가 아닌가?', a: 'Shadow DOM 스타일 경계 · 폼 연동 · SSR 문제와 팀 학습 비용. 우리 요구는 「같은 HTML이면 같은 모양 · 동작」이라 CSS 클래스 + document 위임 JS로 충분했다.' },
    { q: 'Radix를 빼면 접근성은?', a: '브라우저 기본 dialog(포커스 트랩 · Esc · inert)와 popover 위에 필요한 것만 직접 구현했다. axe-core 8조합 위반 0으로 확인했고, 키보드 동작은 headless로 검사한다.' },
    { q: '래퍼를 왜 남겼나?', a: '화면 수백 곳을 안 고치려고. 대신 래퍼 코드는 오히려 늘었다. 겉 API를 유지하는 비용이다.' },
  ],
  related: ['ds-runtime-load', 'modal-stack', 'feature-folder'],
  authorship: '컨벤션 통합 · 구조 · 배포 방식 결정 · 제품 적용은 본인. 코드 초안은 AI 코딩 도구와 함께 작성하고 직접 검토 · 수정 · 커밋했다.',
}
