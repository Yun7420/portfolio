import type { Note } from './types'
import actions from './code/input-vs-query.1.txt?raw'
import components from './code/input-vs-query.2.txt?raw'

export const inputVsQuery: Note = {
  id: 'input-vs-query',
  project: 'VD-IMS',
  title: '입력값과 조회값 분리 — 글자마다가 아니라 실행 때 조회 1회(구조상)',
  oneLine: '검색어를 queryKey에 바로 묶지 않고, 검색 버튼·Enter 때만 조회값으로 복사한다.',
  period: '2024.04',
  problem: ['검색어를 조회 조건(queryKey)에 바로 묶으면 글자마다 queryKey가 바뀌어 글자 수만큼 조회가 나간다.'],
  options: [
    { name: '디바운스(시간 기준)', summary: '마지막 입력 뒤 일정 시간이 지나면 조회. 사용자가 멈추기만 해도 조회가 나간다.' },
    { name: '입력값/조회값 분리(사용자 행동 기준)', summary: '관리 화면은 「검색 버튼·Enter」 관례라 이쪽이 맞다.', chosen: true },
  ],
  steps: [
    '스토어에 inputKeyword(타이핑 중)와 keyword(조회에 쓰는 값)를 따로 두고, 버튼·Enter 때만 복사한다.',
    '조회 훅은 확정값 keyword만 queryKey에 넣는다.',
    '입력창은 inputKeyword만 구독하고, 버튼은 값을 구독하지 않는다.',
  ],
  blocks: [
    { title: '쓰기 전용 actions', lang: 'ts', source: actions, note: '타이핑은 입력값만, 실행은 조회값 확정 + 1페이지.' },
    { title: '입력창 · 버튼 · queryKey', lang: 'tsx', source: components, note: '타이핑해도 버튼은 리렌더 0, queryKey 변화 0.' },
  ],
  points: [
    '「10글자 입력 시 조회 10회 → 1회」는 측정값이 아니라 구조상 계산이다. queryKey에 keyword만 들어가므로 타이핑 중엔 바뀔 것이 없다.',
    '디바운스와 분리는 목적이 다르다. 디바운스는 「덜 자주」, 분리는 「사용자가 원할 때만」이다.',
  ],
  limits: [
    '이 화면은 처음부터 분리해서 설계했다. 「글자마다 조회하던 화면을 고쳤다」가 아니라 「글자마다 조회되지 않게 설계했다」가 정확하다.',
    '「10글자에 1회」는 Network 탭으로 센 측정값이 아니라 구조상 계산이다.',
  ],
  questions: [
    { q: '디바운스로 하지 않은 이유는?', a: '관리 화면은 검색 버튼·Enter로 조회하는 관례가 있다. 디바운스는 멈추기만 해도 조회가 나가서 의도와 다르게 결과가 바뀐다. 사용자 행동 기준으로 분리하는 게 맞았다.' },
  ],
  related: ['rerender-scope', 'query-options'],
}
