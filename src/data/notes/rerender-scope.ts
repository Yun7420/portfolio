import type { Note } from './types'
import before from './code/rerender-scope.1.txt?raw'
import store from './code/rerender-scope.2.txt?raw'
import components from './code/rerender-scope.3.txt?raw'
import util from './code/rerender-scope.4.txt?raw'

export const rerenderScope: Note = {
  id: 'rerender-scope',
  project: 'VD-IMS',
  title: '리렌더 범위 격리 — 상태 구조 재설계',
  oneLine: '필터 하나를 바꾸면 페이지 전체가 다시 그려지던 화면을, 각 요소가 자기 상태 조각만 구독하도록 재설계했다.',
  period: '2024.04 – 2024.06',
  problem: [
    '옛 화면은 페이지 컴포넌트 하나가 조회 조건 14개 필드, 입력 중인 검색값 7개, 목록, 총 건수, 선택 항목을 전부 useState로 들고 있었다. 입력창에 한 글자 치면 검색값이 바뀌고, 페이지 전체(필터 표·목록 표·페이지네이션)가 다시 그려졌다.',
    '상태가 한곳에 섞여 있어 「어느 컴포넌트가 무엇 때문에 다시 그려지는지」가 보이지 않았다.',
  ],
  options: [
    { name: '컴포넌트마다 useState로 쪼개고 props로 내려주기', summary: '형제끼리 값을 나눠 써야 해서 결국 부모로 다시 올라간다.' },
    { name: 'Context', summary: '값 하나만 바뀌어도 그 Context를 쓰는 컴포넌트가 모두 다시 그려진다.' },
    { name: '전역 store(Jotai atom 하나) + selector로 필요한 조각만 구독 + 쓰기 전용 actions', summary: '팀이 이미 정한 표준. 각 컴포넌트가 자기 조각이 바뀔 때만 다시 그려진다.', chosen: true },
  ],
  steps: [
    '컴포넌트를 요소 단위로 쪼갬. Filter는 배치만 하고, 실제 값은 DateType·DateRange·SearchInput·SearchButton이 각자 store에서 읽는다. List도 ListTop(총 건수)·ListMiddle(표)·ListBottom(페이지)으로 분리.',
    '스토어를 3파일로 분리. store.ts(원본 atom + 초기값) / selector.ts(꺼낼 조각 목록) / actions.ts(쓰기 전용 atom). 훅 하나가 셋을 묶어 { store, selector, actions }로 돌려준다.',
    '입력값과 조회값 분리(자동 등록 화면에서 처음부터 쓴 방식, input-vs-query 노트). inputKeyword(타이핑 중)와 keyword(조회에 쓰는 값)를 나눠, 타이핑은 inputKeyword만 바꾸고 검색 버튼·엔터 때 keyword로 복사한다. 타이핑 중엔 SearchInput만 다시 그려지고 API(React Query 키에 keyword만 들어감)도 나가지 않는다.',
    '쓰기만 하는 컴포넌트는 구독하지 않음. SearchButton은 actions만 쓰고 값을 읽지 않아, useSetAtom 기반이라 store가 바뀌어도 다시 그려지지 않는다.',
  ],
  blocks: [
    { title: '전 — 페이지 컴포넌트 하나에 모든 상태', lang: 'tsx', source: before, note: '입력 한 글자가 페이지 전체 setState로 이어지는 구조.' },
    { title: '후 — store · selector · actions 분리', lang: 'ts', source: store, note: '컴포넌트는 selector의 조각 하나만 고른다. actions는 전부 쓰기 전용 atom.' },
    { title: '후 — 요소 단위 컴포넌트', lang: 'tsx', source: components, note: 'SearchInput은 inputKeyword만, ListTop은 총 건수만, SearchButton은 아무것도 구독하지 않는다.' },
    { title: '공용 유틸 — useSelectAtom', lang: 'ts', source: util, note: 'selectAtom으로 조각을 뽑아 값이 같으면(Object.is) 다시 그리지 않는다.', credit: '동료 작성 공용 유틸. 이 노트의 본인 몫은 화면별 분해와 store 재설계 적용.' },
  ],
  points: [
    '「전역 상태 하나」와 「세분 구독」은 모순이 아니다. 원본 atom은 하나여도 selector가 조각을 뽑으면 구독 범위는 컴포넌트마다 다르다.',
    '쓰기 전용 atom(useSetAtom)은 값을 구독하지 않으므로, 버튼처럼 쓰기만 하는 컴포넌트는 리렌더 0이 된다.',
    '입력값과 조회값을 나누면 타이핑마다 리렌더·API 호출이 나가지 않는 구조가 된다(측정값이 아니라 구조상 계산). 디바운스(시간 기준)가 아니라 사용자 행동 기준이라 관리 화면 관례(검색 버튼·Enter)와 맞는다.',
  ],
  limits: [
    '검증은 React DevTools 「Highlight updates when components render」로 입력·필터 변경 시 깜빡이는 범위가 해당 요소만인지 눈으로 확인했다. 렌더 횟수를 숫자로 남긴 기록은 없다. Profiler로 전·후를 수치로 남겼다면 더 좋았을 것.',
    'useSelectAtom이 렌더마다 selectAtom(...)을 새로 만든다(useMemo 없음). 동작은 맞지만 구독을 매번 새로 거는 비용이 있다. 다음 프로젝트(PV-IMS)에서는 메모해서 고쳤다.',
    '조회 훅이 서버 응답을 store에 복사한다(서버 데이터가 두 군데). 다음 프로젝트 컨벤션은 「서버 데이터는 Jotai에 복사하지 않는다, React Query가 원본」으로 바꿨다.',
  ],
  questions: [
    { q: 'Context로도 되지 않나?', a: 'Context는 value가 바뀌면 그 Context를 쓰는 컴포넌트가 전부 다시 그려진다. 여러 필드가 섞인 상태라면 selector로 「내 조각이 바뀌었을 때만」 다시 그리는 구조가 맞다고 판단했다.' },
    { q: 'selectAtom을 렌더마다 만들면?', a: '동작은 같지만 구독을 매번 새로 거는 비용이 있다. useMemo로 고정하는 게 맞고, 새 프로젝트에서는 그렇게 고쳤다.' },
    { q: '검증은 어떻게 했나?', a: 'DevTools Highlight updates로 입력할 때 입력창만 깜빡이는지 확인했다. Profiler로 렌더 횟수를 숫자로 남겼다면 더 좋았을 것이라 아쉬운 점으로 말한다.' },
  ],
  cases: ['dedupe'],
  related: ['input-vs-query', 'feature-folder', 'query-options'],
  authorship: '공용 유틸(useSelectAtom, createActions)과 렌더 규칙 문서는 동료가 먼저 만들었다. 본인 몫은 화면별 분해와 store 재설계를 적용한 것. 옛 화면을 별도 리모트 패키지로 빼내는 작업부터 리뉴얼·성능 최적화까지 본인이 했고, 이후 검색 필터 유지 같은 수정은 동료가 이어서 했다.',
}
