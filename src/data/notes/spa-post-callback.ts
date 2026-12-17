import type { Note } from './types'
import flow from './code/spa-post-callback.1.txt?raw'
import server from './code/spa-post-callback.2.txt?raw'

export const spaPostCallback: Note = {
  id: 'spa-post-callback',
  project: '우리가족백신수첩',
  title: '정적 앱이 받을 수 없는 콜백 — POST는 Express 한 줄로, 앱 복귀는 딥링크로',
  oneLine: '본인인증사는 결과를 POST로 돌려주고, 앱 안의 웹뷰는 외부 리다이렉트를 자기 주소로 받을 수 없다. 웹은 Express가 POST를 GET으로 바꿔 SPA 라우트로, 앱은 정적 callback 페이지가 커스텀 스킴으로 앱을 깨운다.',
  period: '2025.12',
  problem: [
    '본인인증사는 결과를 POST로 보낸다. 정적 파일로 배포하는 SPA는 POST 요청을 받을 라우트가 없다.',
    '앱에서 소셜 로그인을 하면 인가 서버가 웹 주소로 리다이렉트한다. 앱 안의 웹뷰는 그 리다이렉트를 「자기 화면」으로 받을 수 없다.',
  ],
  options: [
    { name: '백엔드가 받아서 프론트로 넘김', summary: '웹 서비스(안심예방접종 통합서비스)는 백엔드가 받아 넘겨 주는 흐름(프론트 저장소 밖). 앱 저장소는 이미 웹 배포용 Express가 있어 거기서 처리.' },
    { name: 'Express 한 라우트가 POST → 302 GET', summary: '정적 서빙 서버에 라우트 하나. SPA 코드는 GET 라우트만 알면 된다.', chosen: true },
    { name: '앱 복귀: 유니버설 링크', summary: '도메인 검증 파일·OS별 설정이 필요해 이번엔 커스텀 스킴으로.' },
    { name: '앱 복귀: 정적 callback.html → 커스텀 스킴', summary: '페이지 스크립트 한 줄. 카카오 · 네이버 · Apple 같은 방식.', chosen: true },
  ],
  steps: [
    'server.js에 콜백 경로 하나. POST면 body/query에서 type과 enc_data를 꺼내 302로 SPA 라우트(GET)에 넘긴다. GET은 정적 파일 그대로.',
    'SPA 라우트는 query의 enc_data로 백엔드 검증 요청. 이 뒤는 웹 서비스의 복귀 페이지와 같은 흐름(auth-return-flow 노트).',
    '앱 소셜 로그인: 인앱 브라우저로 인가 페이지를 열고, redirect_uri를 정적 callback 페이지로. 페이지 스크립트가 파라미터를 그대로 커스텀 스킴에 실어 앱을 앞으로 가져온다. 앱은 딥링크 파라미터로 로그인 요청.',
    '웹/앱 분기는 Capacitor.isNativePlatform() 한 곳. redirect_uri와 여는 방법(Browser.open vs location.replace)만 다르다.',
  ],
  blocks: [
    { title: '흐름 — 본인인증(웹) · 소셜(웹) · 소셜(앱)', lang: 'text', source: flow, note: '세 경우 모두 "누가 먼저 받나"만 다르다.' },
    { title: 'server.js 라우트 · callback.html', lang: 'js', source: server, note: 'Express는 웹 배포용. 앱 안에서는 이 경로를 쓰지 않는다(앱은 딥링크).' },
  ],
  points: [
    'SPA가 못 받는 요청을 SPA 코드 밖에서 해결했다. 앱 라우트는 GET 하나만 안다.',
    '콜백 페이지는 로직이 없다. 파라미터를 옮겨 싣기만 하고 검증은 앱 · 백엔드가 한다.',
  ],
  limits: [
    '커스텀 스킴은 다른 앱이 같은 스킴을 등록할 수 있다. 가로채기를 막으려면 유니버설 링크/앱 링크가 더 안전하다.',
    'Express 라우트는 웹 배포에만 있다. 앱은 본인인증 결과도 딥링크로 받는다.',
  ],
  questions: [
    { q: '왜 SPA에서 직접 안 받나?', a: '정적 파일 서버는 POST 라우트가 없다. 받는 쪽을 하나 두되 SPA 코드엔 영향이 없게 302로 GET으로 바꿔 넘겼다.' },
    { q: '앱은 왜 callback 페이지가 필요한가?', a: '인가 서버는 https 주소로만 리다이렉트한다. 그 주소에 정적 페이지를 두고 거기서 커스텀 스킴으로 바꿔야 OS가 앱을 깨운다.' },
  ],
  related: ['auth-return-flow', 'app-store-review', 'fcm-token-bridge'],
}
