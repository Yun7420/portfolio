import type { Note } from './types'
import form from './code/login-form-stack.1.txt?raw'
import request from './code/login-form-stack.2.txt?raw'

export const loginFormStack: Note = {
  id: 'login-form-stack',
  project: '신규 프로젝트 표준 구축',
  title: '로그인 — Zod 스키마 한 곳 · react-hook-form 검증 · React Query 요청 · Jotai 저장으로 자동 로그인',
  oneLine: '키오스크 웹앱. 입력 규칙을 스키마 한 곳에 두고(메시지는 i18n 키) 타입도 거기서 뽑는다. 잘못된 입력은 서버까지 보내지 않고, 로그인 상태는 localStorage atom에 두어 재방문 때 자동 로그인. getOnInit 하나로 첫 렌더 튕김을 잡았다.',
  period: '2026.07',
  problem: [
    '접종 현장 키오스크에서 매번 로그인하면 현장이 멈춘다. 재방문 자동 로그인이 필요했다.',
    '잘못된 입력(빈 값 · 한글 아이디 · 길이 초과)을 서버까지 보내면 왕복이 낭비되고 에러 문구가 서버 사정에 따라 달라진다.',
  ],
  options: [
    { name: '화면 코드에서 if로 검증', summary: '규칙이 화면에 흩어지고 타입과 따로 논다.' },
    { name: 'Zod 스키마 + zodResolver', summary: '규칙 · 메시지 키 · 타입이 한 곳. 폼 라이브러리가 그대로 쓴다.', chosen: true },
    { name: '세션: 메모리만', summary: '새로고침마다 로그인.' },
    { name: '세션: atomWithStorage', summary: 'Jotai atom이 localStorage와 동기화. 앱 어디서든 같은 atom.', chosen: true },
  ],
  steps: [
    '스키마: authId(1~20자, 한글 불가) · password(1~20자) · saveId. 메시지는 i18n 키라 언어가 바뀌어도 스키마는 그대로. LoginInput 타입은 z.infer.',
    '폼: useForm + zodResolver, mode onSubmit. 실패 콜백에서 첫 에러 키를 번역해 토스트(키오스크는 필드 아래 글자보다 토스트가 잘 보인다).',
    '요청: useMutation. 성공 → 스토어 저장 · 아이디 저장 여부 처리 · /home으로 replace 이동(viewTransition). 실패 → 서버 메시지가 있으면 우선(요청 언어 헤더로 이미 번역돼 온다), 없으면 우리 키.',
    '세션: atomWithStorage(getOnInit: true). 이게 없으면 첫 렌더가 빈 세션으로 그려져 보호 라우트가 로그인 화면으로 보냈다가 돌아오고, URL에 있던 목록 필터가 날아갔다. 첫 렌더부터 저장값을 읽게 해 해결(코드 주석에 기록).',
  ],
  blocks: [
    { title: 'schema.ts · login-form.tsx', lang: 'tsx', source: form, note: '규칙을 바꾸면 스키마 한 곳. 타입은 따라온다.' },
    { title: 'use-login.ts · auth store', lang: 'ts', source: request, note: 'getOnInit 한 줄이 「로그인 화면으로 튕겼다가 돌아오는」 증상의 원인이었다.' },
  ],
  points: [
    '스키마가 단일 진실. 검증 규칙 · 에러 메시지 키 · TypeScript 타입이 한 선언에서 나온다.',
    '서버 메시지 우선. 서버가 언어 헤더로 번역해 주니 프론트는 코드가 없을 때만 자기 문구를 쓴다.',
    'getOnInit. 저장소 기반 atom은 「언제 읽나」가 첫 렌더 동작을 바꾼다.',
  ],
  limits: [
    '토큰을 localStorage에 둔다(키오스크 편의 우선). XSS에 노출될 수 있다. 강화하려면 httpOnly 쿠키 검토(백엔드와 협업 과제).',
    '자동 로그인 만료 정책은 토큰 만료에 맡긴다. 기기 공유 상황의 명시적 로그아웃 UX는 별도.',
  ],
  questions: [
    { q: '왜 Zod인가?', a: '규칙에서 타입이 나오고, resolver로 폼 라이브러리가 그대로 쓴다. 메시지를 i18n 키로 두면 다국어도 스키마 수정 없이 된다.' },
    { q: 'getOnInit이 뭘 바꾸나?', a: '기본은 첫 렌더를 초기값으로 그린 뒤 저장값을 읽는다. 보호 라우트가 그 한 프레임에 「비로그인」으로 판단해 리다이렉트한다. true면 첫 렌더부터 저장값이다.' },
    { q: '토큰을 localStorage에 두는 위험은?', a: 'XSS로 읽힐 수 있다. 키오스크라 편의를 택했고, httpOnly 쿠키로 옮기는 건 백엔드와 함께 결정할 항목으로 남겼다.' },
  ],
  related: ['token-refresh', 'reusable-deploy', 'i18n-lazy'],
}
