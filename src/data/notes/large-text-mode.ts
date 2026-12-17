import type { Note } from './types'
import flow from './code/large-text-mode.1.txt?raw'
import store from './code/large-text-mode.2.txt?raw'
import scss from './code/large-text-mode.3.txt?raw'

export const largeTextMode: Note = {
  id: 'large-text-mode',
  project: '우리가족백신수첩',
  title: '큰 글씨 모드 — 글자 스타일마다 2단계를 정해 두고 html 속성 하나로 전환',
  oneLine: '고령층 사용자용. 타이포 토큰 12종에 기본/큰 px 쌍을 정의하고, Pinia 상태 → html data 속성 → CSS 선택자로 약 400곳이 동시에 바뀐다. JS 재렌더 없음, 설정은 localStorage.',
  period: '2025.02',
  problem: [
    '어르신 사용자가 많아 글자를 키우는 설정이 필요했다. 화면마다 font-size를 조건으로 바꾸면 수백 곳을 고쳐야 하고 빠뜨린다.',
    'OS 글자 크기(동적 글꼴)에 맡기면 디자인이 깨지는 곳을 통제하기 어렵다.',
  ],
  options: [
    { name: '화면마다 v-if / class 분기', summary: '수백 곳. 누락이 생긴다.' },
    { name: 'rem + html font-size 배율', summary: '모든 글자가 같은 비율로 커져 이미 큰 제목은 너무 커지고 레이아웃이 깨진다. 제목·본문 비율 조절 불가.' },
    { name: '토큰마다 기본/큰 px 쌍 + html data 속성', summary: '디자이너가 토큰별로 정한 큰 값을 그대로. 컴포넌트는 mixin 한 줄.', chosen: true },
  ],
  steps: [
    'Pinia store에 isLargeTextMode 불리언. 시작값은 localStorage.',
    '값이 바뀌면 watch에서 localStorage 저장 + document.documentElement에 data-text-mode 주입. 처음엔 onMounted에서 한 번 주입.',
    'SCSS mixin typography($small, $large, $weight). 기본은 small, [data-text-mode="true"] 아래면 large. 토큰(title-01-30-bold = 30/34 등) 12종을 쌍으로 정의.',
    '컴포넌트는 @include body-02-18-regular 한 줄. 설정 화면 토글 하나 → html 속성 하나 → 약 400곳이 CSS만으로 동시에 바뀐다.',
    '검증: 토글 → 전체 화면 즉시 전환, 재시작 후 유지. 글자가 넘치는 화면은 디자이너 가이드의 큰 값(+2~6px)으로 조정.',
  ],
  blocks: [
    { title: '흐름 — 시작 · 토글 · 로그아웃', lang: 'text', source: flow, note: 'JS가 하는 일은 속성 하나 바꾸기뿐이다.' },
    { title: 'use-text-size-store.ts — 전체', lang: 'ts', source: store, note: '로그아웃 때 resetTextMode로 기본값으로 돌린다.' },
    { title: 'typography.scss — mixin과 토큰 12종', lang: 'text', source: scss, note: '제목은 +4, 작은 라벨은 +4~6. 배율이 아니라 토큰별 값이다.' },
  ],
  points: [
    '상태는 html 속성 하나. 재렌더 없이 CSS 선택자가 전부 처리한다.',
    '토큰별 쌍이라 디자이너와 같은 표를 본다. "큰 글씨에서 이 제목은 몇 px"가 코드에 그대로 있다.',
    '컴포넌트가 모드를 모른다. mixin 하나만 쓰면 자동으로 두 단계를 갖는다.',
  ],
  limits: [
    '슬라이더·배율이 아니라 on/off 2단계다.',
    'onMounted를 Pinia setup store 안에서 부른다. 이 store가 App.vue setup에서 처음 만들어지기 때문에 동작하지만, 다른 곳에서 먼저 만들면 첫 주입이 안 될 수 있다. store 생성 시점에 바로 setAttribute 하는 게 안전하다.',
    '첫 화면이 그려진 뒤 mounted에서 속성이 붙어서, 큰 글씨 사용자는 아주 잠깐 작은 글씨가 보일 수 있다. index.html에서 미리 붙이면 해결된다.',
  ],
  questions: [
    { q: '왜 rem 배율이 아니라 토큰별 px 쌍인가?', a: '배율은 모든 글자가 같은 비율로 커져서 이미 큰 제목은 너무 커지고 레이아웃이 깨진다. 토큰마다 디자이너가 정한 큰 값을 따로 두면 제목은 +4, 작은 라벨은 +4~6처럼 화면에 맞게 조절된다.' },
    { q: '왜 클래스가 아니라 data 속성인가?', a: '모드라는 상태 값이라 html 하나에 두고 CSS 선택자로 읽는 게 명확하고, JS는 속성 하나만 바꾸면 된다.' },
    { q: '3단계로 늘리려면?', a: 'mixin 인자에 값 하나 더 받고 선택자 하나 더 추가. 컴포넌트는 그대로다.' },
  ],
  related: ['feature-folder'],
}
