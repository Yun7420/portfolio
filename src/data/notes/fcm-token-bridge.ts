import type { Note } from './types'
import flow from './code/fcm-token-bridge.1.txt?raw'
import native from './code/fcm-token-bridge.2.txt?raw'
import js from './code/fcm-token-bridge.3.txt?raw'
import wiring from './code/fcm-token-bridge.4.txt?raw'

export const fcmTokenBridge: Note = {
  id: 'fcm-token-bridge',
  project: '우리가족백신수첩',
  title: 'FCM 푸시 — iOS 네이티브 토큰을 JS 브릿지로 넘겨 Android와 같은 흐름으로',
  oneLine: 'Android는 Capacitor 이벤트가 바로 FCM 토큰을 주지만 iOS는 APNs 토큰을 준다. 네이티브에서 Firebase가 만든 FCM 토큰을 웹뷰 이벤트로 쏘고, 받은 뒤는 한 저장소 · 한 흐름. 알림 탭은 로그인 전이면 보관했다가 이어서 처리.',
  period: '2025.04 – 2025.11',
  problem: [
    '서버는 FCM 토큰으로 푸시를 보낸다. Android는 Capacitor PushNotifications의 registration 이벤트가 바로 FCM 토큰을 준다. iOS에서 같은 이벤트가 주는 건 Apple(APNs) 디바이스 토큰이라 서버가 쓸 수 없었다.',
    '알림을 눌렀을 때 로그인 전(앱 첫 실행 · 세션 만료)이면 이동할 화면이 없다. 그냥 버리면 사용자는 알림을 눌렀는데 홈만 뜬다.',
  ],
  options: [
    { name: '서드파티 Capacitor FCM 플러그인 추가', summary: '의존성·버전 관리가 늘어난다. Firebase iOS SDK가 이미 들어 있는데 한 겹 더.' },
    { name: '네이티브에서 APNs 토큰을 Firebase에 넘기고, FCM 토큰을 직접 JS로', summary: '이미 있는 SDK로 몇 줄. 받은 뒤는 Android와 같은 JS 코드.', chosen: true },
  ],
  steps: [
    'iOS: APNs 토큰을 받으면 Messaging.apnsToken에 연결(동료 코드) → Firebase가 FCM 토큰을 발급하면 MessagingDelegate 콜백 → 웹뷰에서 CustomEvent를 dispatch(본인).',
    'JS: 플랫폼별로 토큰 받는 곳만 다르고(Android는 registration 이벤트, iOS는 window 이벤트), 받은 뒤는 똑같이 alarmStore.setDeviceToken → 가입·로그인 요청에 is_app(앱/웹)과 함께 서버로.',
    'Android는 토큰이 늦게 올 수 있어 가입·로그인 직전 ensureDeviceToken으로 200ms씩 최대 80회 기다린다. 못 받으면 빈 값으로 진행(가입을 막지 않는다).',
    '알림 탭(포그라운드·백그라운드 공통): data에서 알림 ID · 이동 정보를 꺼내 로그인 상태면 읽음 처리 → 해당 화면. 로그인 전이면 sessionStorage에 보관 → 로그인 완료 후(약관·온보딩이 남았으면 그 뒤) 꺼내서 처리하고 삭제.',
    '검증: 실기기(iOS · Android)에서 토큰 수신 → 서버 발송 → 알림 탭 시 화면 이동 확인.',
  ],
  blocks: [
    { title: '흐름 — iOS · Android · 가입 · 알림 탭', lang: 'text', source: flow, note: '다른 건 토큰이 오는 길뿐. 그 뒤는 같은 코드다.' },
    { title: 'AppDelegate.swift — APNs → Firebase → 웹뷰', lang: 'text', source: native, note: 'APNs 연결(마지막 함수)은 동료 작성. FCM 토큰 → JS 브릿지(가운데 함수)가 본인.' },
    { title: 'push-notifications.ts — 플랫폼 분기와 알림 탭', lang: 'ts', source: js, note: '로그인 전이면 버리지 않고 보관한다.' },
    { title: '토큰 등록 · 보관한 알림 이어서 처리', lang: 'ts', source: wiring, note: 'sessionStorage라 앱을 완전히 껐다 켜면 사라진다. 그 실행에서만 의미 있는 「이어서 할 일」이라 의도한 것.' },
  ],
  points: [
    '네이티브 ↔ JS 경계를 이벤트 하나로 좁혔다. 네이티브는 토큰을 쏘기만 하고, 무엇을 할지는 JS가 정한다.',
    'is_app을 토큰과 같이 보낸다. 기기 OS 이름이 아니라 앱/웹 여부가 서버 발송 대상 판단에 필요한 정보였다.',
    '알림 데이터는 ID와 이동 정보만. 알림 본문에 개인정보를 싣지 않고, 앱이 ID로 조회한다.',
  ],
  limits: [
    '포그라운드 수신은 기록만 한다. 앱을 보고 있을 때 인앱 배너·목록 갱신은 없다(실시간 갱신 기능은 뒤에 뺐다).',
    '웹뷰가 아직 로드 전이면 evaluateJavaScript가 실패할 수 있고 재시도가 없다. FCM이 토큰을 다시 줄 때 회복된다. 더 튼튼하게 하려면 네이티브가 토큰을 들고 있다가 JS가 요청할 때 주는 방식.',
    'JS 문자열에 토큰을 그대로 끼워 넣는다. FCM 토큰엔 따옴표가 없어 문제는 없지만 원칙적으론 JSON 인코딩이 안전하다.',
    'iOS 네이티브 기본 틀과 APNs 연결은 동료 작업. 본인 몫은 FCM 토큰 수신·웹뷰 전달과 JS 흐름 통합 · 알림 탭 처리.',
  ],
  questions: [
    { q: 'APNs 토큰과 FCM 토큰의 차이는?', a: 'APNs 토큰은 Apple 서버가 이 기기를 찾는 주소, FCM 토큰은 Firebase가 그 위에 만든 주소다. 서버는 FCM으로 iOS · Android를 한 번에 보내니 iOS에서도 FCM 토큰이 필요하고, Firebase SDK에 APNs 토큰을 넘겨야 FCM 토큰을 받는다.' },
    { q: '왜 sessionStorage인가?', a: '알림을 누른 그 실행 세션 안에서만 의미가 있는 「이어서 할 일」이라서. localStorage면 며칠 뒤 로그인 때 옛 알림으로 튈 수 있다.' },
    { q: '토큰이 늦게 오면 가입이 막히나?', a: '아니다. 잠깐 기다리되 못 받으면 빈 값으로 진행한다. 토큰은 다음 로그인 때 다시 등록된다.' },
  ],
  related: ['spa-post-callback', 'app-store-review'],
}
