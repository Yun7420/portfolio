import type { Note } from './types'
import flow from './code/auth-return-flow.1.txt?raw'
import request from './code/auth-return-flow.2.txt?raw'
import returned from './code/auth-return-flow.3.txt?raw'
import social from './code/auth-return-flow.4.txt?raw'

export const authReturnFlow: Note = {
  id: 'auth-return-flow',
  project: '안심예방접종 통합서비스',
  title: '본인인증 · 소셜 로그인 — 프론트 서버 없이 결과 받기와 일회성 코드 가드',
  oneLine: 'Next.js를 걷어내며 사라진 "인증 결과를 받는 서버"를 백엔드로 옮기고, 프론트는 암호화 값을 넘겨 인증 ID만 받는다. 한 번만 쓸 수 있는 값(enc_data · OAuth code)은 useRef 가드로 두 번 요청되지 않게 했다.',
  period: '2026.05 – 2026.06',
  problem: [
    '예전(Next.js)엔 본인인증 결과를 Next 서버가 POST로 받아 body를 꺼내고 복호화까지 프론트 쪽에서 했다. React SPA로 옮기면서 "결과를 받을 서버 주소"와 "복호화할 곳"이 사라졌다.',
    'enc_data와 OAuth code는 한 번 쓰면 끝나는 값이다. React StrictMode(개발)·의존성 변화로 effect가 두 번 돌면 두 번째 요청이 "이미 사용된 값"으로 실패했다.',
  ],
  options: [
    { name: 'SPA 옆에 작은 프록시 서버', summary: '인프라가 다시 늘어난다. 걷어낸 이유가 없어진다.' },
    { name: '백엔드가 결과를 받고 프론트로 넘김, 복호화·검증은 백엔드 API', summary: '민감한 복호화 결과가 프론트 URL·상태에 남지 않는다.', chosen: true },
    { name: '중복 실행: StrictMode 끄기', summary: '증상만 숨긴다. 운영에서 의존성 변화로 다시 돌면 같은 문제.' },
    { name: '중복 실행: state 플래그', summary: '다음 렌더에서야 보이고 리렌더를 일으킨다. 첫 렌더 사이에 경쟁.' },
    { name: '중복 실행: useRef 플래그', summary: '렌더 없이 즉시 기록. 요청 전에 먼저 true로.', chosen: true },
  ],
  steps: [
    '인증 화면에서 버튼 → 백엔드에 요청 정보 + flow(어느 흐름인지)를 보냄 → 백엔드가 enc_data · token_version_id · integrity_value를 돌려줌 → 숨은 form에 채워 인증 창으로 submit.',
    '사용자가 인증 → 인증사가 백엔드 return URL로 결과를 보냄 → 백엔드가 프론트 주소 /verify-return/{flow}?enc_data=…로 넘겨줌. (이 단계는 백엔드 저장소. 프론트는 라우트와 flow 전달로 확인)',
    '프론트 VerifyReturn 페이지가 query의 enc_data를 백엔드로 보냄 → 백엔드가 복호화·저장 후 인증 ID만 돌려줌.',
    'URL의 flow 값으로 분기(아이디 찾기 · 비밀번호 찾기 · 회원가입). 인증 ID를 query에 붙여 replace 이동 → 뒤로 가기로 다시 실행되지 않는다.',
    '각 화면은 인증 ID(+ 1단계에서 sessionStorage에 둔 요청 본문)로 조회 · 가입 API 호출. 성공하면 sessionStorage 정리.',
    '중복 실행 가드 세 곳. VerifyReturn은 didSubmitRef, 아이디 찾기는 lastFetchedCodeRef(같은 ID면 다시 안 부름), 소셜 로그인은 loginAttemptedRef.',
    '검증. 개발 모드(StrictMode)에서 인증 복귀·카카오/네이버 콜백 진입 시 백엔드 요청이 1번만 나가는지 네트워크 탭으로 확인.',
  ],
  blocks: [
    { title: '흐름 — 예전 · 지금 · 소셜 로그인', lang: 'text', source: flow, note: '②의 "백엔드 return URL → 프론트 redirect" 구간은 백엔드 몫.' },
    { title: '인증 요청 — 숨은 form과 submit', lang: 'tsx', source: request, note: '인증사 쪽 코드값·주소는 상수 이름만 보인다.' },
    { title: '복귀 페이지 — enc_data를 넘기고 인증 ID만 들고 이동', lang: 'ts', source: returned, note: 'didSubmitRef.current = true가 await 앞에 있다. 요청을 보내기 전에 막아야 두 번째 effect가 바로 멈춘다.' },
    { title: '소셜 로그인 — state 생성·검증과 code 가드', lang: 'ts', source: social, note: 'state는 "내가 시작한 로그인"의 증거. 콜백에서 같은 값일 때만 code를 쓴다.' },
  ],
  points: [
    '가드를 ref로 두고 요청 전에 먼저 기록한다. state였다면 두 번째 effect가 첫 번째 set을 못 본다.',
    'replace 이동으로 복귀 페이지를 히스토리에서 지운다. 뒤로 가기가 enc_data 페이지로 돌아가 재요청하는 경로를 끊는다.',
    '인증 ID만 URL에 남는다. 이름 같은 복호화 결과는 백엔드에 있고 프론트는 ID로 조회한다.',
    '소셜 콜백 진입 때 이전 시도가 남긴 가입 대기 정보를 먼저 지운다. 남아 있으면 다른 계정 정보와 섞여 가입 화면이 열린다.',
  ],
  limits: [
    '백엔드 쪽(결과 수신 · 복호화 API)은 프론트 저장소 밖 작업. 본인 몫은 화면 흐름(인증 화면 · 복귀 화면 · flow 분기 · 각 화면 연결)과 중복 실행 가드.',
    '블록 4의 state 생성·검증은 공개본에서 보강한 부분이다. 처음 구현은 code 중복 실행 방지에 집중했고, state 검증은 뒤에 개선 항목으로 올렸다.',
    '인증사 요청 번호 등 세부 값은 백엔드가 요청마다 만드는 쪽이 맞다고 보고 개선 항목으로 두었다.',
  ],
  questions: [
    { q: '왜 state가 아니라 ref로 막았나?', a: 'state는 바꿔도 다음 렌더에서야 보이고 리렌더도 일으킨다. ref는 즉시 기록되고 렌더와 무관해서, effect가 연달아 두 번 돌 때 두 번째가 바로 막힌다. StrictMode를 끄는 건 증상만 숨기는 것이다.' },
    { q: 'OAuth state는 왜 필요한가?', a: 'CSRF 방어. 공격자가 자기 계정으로 받은 code를 담은 콜백 링크를 피해자에게 열게 하면 피해자 브라우저가 공격자 계정으로 로그인될 수 있다. 시작할 때 만든 랜덤 값과 돌아온 값이 같아야 "내가 시작한 로그인"이 보장된다.' },
    { q: 'Next를 걷어내면서 바뀐 점은?', a: '결과를 받는 서버 역할을 백엔드로 옮기고, 프론트는 query로 받은 enc_data를 넘기고 인증 ID만 받아 다음 화면으로 간다. 민감한 복호화 결과는 프론트 URL·상태에 남지 않는다.' },
  ],
  related: ['token-refresh', 'non-token-401'],
}
