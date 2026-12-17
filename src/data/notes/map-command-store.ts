import type { Note } from './types'
import structure from './code/map-command-store.1.txt?raw'
import store from './code/map-command-store.2.txt?raw'

export const mapCommandStore: Note = {
  id: 'map-command-store',
  project: '가도돼멍',
  title: '지도는 ref에 한 번만, 버튼 → 지도 명령은 Zustand 구독으로',
  oneLine: 'Kakao Maps 인스턴스를 React 밖(ref)에 두고 마커만 별도 effect로 갱신하는 구조를 이어받아 클러스터링 · 줌별 핀을 확장. 화면 곳곳의 현재 위치 · 확대/축소 버튼은 props 대신 요청 번호 스토어를 구독해 지도 리렌더 없이 동작.',
  period: '2026.07',
  problem: [
    '지도 SDK 객체(Map · Clusterer)를 React state로 두면 부모가 다시 그려질 때마다 지도가 다시 만들어지거나 마커가 전부 깜빡인다.',
    '현재 위치 · 확대/축소 버튼은 화면 여러 곳에 있는데 지도 객체는 지도 컴포넌트 안 ref에만 있다. props로 콜백을 내려보내면 단계가 깊어지고, 상태에 좌표를 넣으면 같은 값 재요청이 무시된다.',
  ],
  options: [
    { name: '지도 객체를 state에', summary: '바뀔 때마다 리렌더. 의존성에 넣으면 지도를 다시 만든다.' },
    { name: '지도 객체를 ref에, 마커는 별도 effect', summary: '지도는 한 번. 장소 · 선택 · 줌이 바뀔 때만 마커 effect.', chosen: true },
    { name: '명령: props 콜백 / state 좌표', summary: '단계가 깊어지거나 같은 명령이 무시된다.' },
    { name: '명령: 요청 번호(sequence) 스토어 구독', summary: '같은 명령도 번호가 늘어 매번 동작. 지도 컴포넌트 리렌더 0.', chosen: true },
  ],
  steps: [
    '지도 인스턴스 · 클러스터러 · 콜백을 useRef에. 지도는 effect 하나에서 SDK 로드 후 한 번만 생성(key · 재시도 때만 다시).',
    '마커는 places · selectedId · pinScale이 바뀔 때만 도는 별도 effect에서 추가/정리. 줌 7 이상은 클러스터러, 줌 단계별 핀 크기, 캠핑 마커, fit, 터치/선택 처리를 얹었다.',
    '콜백은 ref에 최신값만 갈아 끼워 effect 의존성에서 뺀다. 컴포넌트는 memo.',
    '명령 스토어: locateSequence · zoomRequest{sequence, delta}. 버튼은 requestZoom(+1)처럼 번호를 올리고, 지도는 subscribeWithSelector로 번호 변화만 구독해 ref의 지도 객체를 움직인다.',
  ],
  blocks: [
    { title: '구조 — 지도 컴포넌트와 명령 흐름', lang: 'text', source: structure, note: '골격(ref · 지도 1회 생성)은 동료 프로토타입. 클러스터링 · 핀 · 명령 스토어가 본인 확장.' },
    { title: 'map-control-store.ts · 지도 쪽 구독', lang: 'ts', source: store, note: '버튼 쪽 함수는 훅이 아니라 어디서든 부를 수 있다.' },
  ],
  points: [
    '화면에 그리는 값이 아니면 state가 아니다. SDK 인스턴스는 ref.',
    '명령을 데이터(좌표)가 아니라 요청 번호로 표현한다. 같은 명령 두 번이 두 번 동작한다.',
    '지도 컴포넌트는 구독만 한다. 버튼이 몇 개든 지도 코드는 그대로.',
  ],
  limits: [
    'places가 바뀌면 마커 effect가 전부 지우고 다시 그린다. id 기준 diff는 아니다. SDK 타입이 any.',
    '명령이 스토어를 거치므로 「누가 보냈는지」는 남지 않는다. 디버깅은 Zustand devtools로.',
    '지도 컴포넌트의 기본 골격(ref · 지도 1회 생성 · 마커 effect 분리)은 동료가 시작했다. 본인은 그 위에 클러스터러 · 핀 · 명령 구독을 확장했다.',
  ],
  questions: [
    { q: '지도 객체를 state가 아니라 ref에 둔 이유는?', a: '화면에 그리는 값이 아니라 외부 SDK 인스턴스라서. state면 바뀔 때마다 다시 그려지고, 의존성에 넣으면 지도를 다시 만들게 된다.' },
    { q: '마커가 많아지면?', a: '지금은 장소 목록이 바뀌면 다 지우고 다시 그린다 + 줌 7 이상은 클러스터러. 더 많아지면 id 기준 diff(추가/삭제분만) 또는 화면 영역 안 마커만 그리기.' },
    { q: '왜 이벤트 버스가 아니라 Zustand인가?', a: '이미 쓰는 스토어라 의존성이 안 늘고, subscribeWithSelector로 리렌더 없이 값 변화만 들을 수 있다. devtools로 명령 이력도 보인다.' },
  ],
  related: ['orval-domain-wrapper', 'rerender-scope'],
}
