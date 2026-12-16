import type { Note } from './types'
import provider from './code/modal-stack.1.txt?raw'
import memo from './code/modal-stack.2.txt?raw'
import usage from './code/modal-stack.3.txt?raw'
import team from './code/modal-stack.4.txt?raw'

export const modalStack: Note = {
  id: 'modal-stack',
  project: 'VD-IMS',
  title: 'Context 기반 전역 모달 스택',
  oneLine: '모달마다 복제되던 isOpen 상태를 걷어내고, 스택 배열 하나로 모달 위에 모달을 호출 한 줄로 띄운다.',
  period: '2024.06',
  problem: [
    'API 실패 알림, 진입 안내, Confirm 같은 모달마다 isOpen state·토글 핸들러·JSX 분기가 컴포넌트마다 복제됐다.',
    '모달 위에 모달(폼 → Confirm → Alert)은 isOpen 하나로 표현하기 어렵다.',
  ],
  options: [
    { name: '페이지별 useState 유지', summary: '복제가 계속 늘어난다.' },
    { name: '전역 상태 라이브러리', summary: '열기·닫기 두 함수만 전역이면 되는데 의존성이 늘어난다.' },
    { name: 'Context + 스택 배열', summary: '의존성 없이 호출 한 줄. Provider가 스택을 들고 순서대로 그린다.', chosen: true },
  ],
  steps: [
    'ModalProvider가 modalStack 배열을 들고, showModal(type, props) = push, closeModal() = pop.',
    '타입별 컴포넌트는 modalComponentMap(alert/confirm/active)으로 고르고, z-index는 1000 + index로 자동 분리.',
    'Context value는 useCallback + useMemo로 고정해 구독 컴포넌트의 불필요한 리렌더를 막는다.',
    '이후 리팩토링하면서 스택 개념은 유지한 채 사내 디자인 시스템 모달로 통합했다.',
  ],
  blocks: [
    { title: 'ModalProvider · useModal', lang: 'tsx', source: provider, note: '스택 배열 하나, push/pop 두 함수, 타입별 컴포넌트 맵.' },
    { title: '리렌더 최적화', lang: 'tsx', source: memo, note: 'value 객체가 렌더마다 새로 만들어지면 useModal을 쓰는 모든 컴포넌트가 다시 그려진다.' },
    { title: '적용과 호출', lang: 'tsx', source: usage, note: '앱 최상단에 Provider 한 번, 페이지에서는 showModal 한 줄.' },
    { title: '(참고) 팀 코드 — 같은 스택을 Jotai atom으로', lang: 'ts', source: team, note: '배열 atom 하나에 push/pop, 렌더러가 순서대로 그린다. 타입별 props를 ModalPropsMap으로 좁힌 점이 다르다.', credit: '동료 최초 작성. 본인 Context 버전과의 선후 관계는 확인하지 못해 「제가 만든 Context 스택 모달」과 「팀 코드」를 구분해서 말한다.' },
  ],
  points: [
    '「모달 상태」를 boolean 여러 개가 아니라 「열려 있는 것들의 목록」으로 보면 중첩이 자연스럽게 풀린다.',
    'Context value 메모이즈는 선택이 아니라 필수다. Provider가 리렌더될 때마다 새 객체를 주면 Context의 장점이 사라진다.',
  ],
  limits: [
    'Portal 미적용. 부모의 overflow·z-index에 갇힐 수 있다.',
    '스크롤 잠금, ESC·오버레이 닫기가 없다.',
    'key={index}라 중간 제거가 불안전하다. 고유 id가 필요하다.',
    'props: any. 판별 유니온으로 좁히면 자동완성과 오타 방지가 된다.',
    'closeModal은 마지막 것만 닫는다.',
  ],
  questions: [
    { q: '왜 상태 라이브러리 말고 Context인가?', a: '모달 열기·닫기 두 함수만 전역이면 되고 의존성을 늘릴 이유가 없었다. 대신 value 메모이즈로 리렌더 비용을 막았다.' },
    { q: '스택 중간 모달만 닫으려면?', a: '지금은 pop만 가능하다. 고유 id를 붙이고 closeModal(id)로 filter하도록 바꿔야 한다. key도 id로.' },
    { q: '왜 디자인 시스템으로 옮겼나?', a: '여러 앱과 리모트가 같은 모달을 써야 해서, 스택 개념은 유지하고 화면·접근성은 디자인 시스템 한 곳에서 관리하기 위해서다.' },
  ],
  authorship: 'Context 스택 버전은 본인이 설계하고 기술 블로그에 공개한 코드다. 현재 저장소에 남아 있는 Jotai 버전은 동료가 처음 썼고 이후 수정을 함께 했다.',
}
