import type { Note } from './types'
import table from './code/app-store-review.1.txt?raw'
import plist from './code/app-store-review.2.txt?raw'
import apple from './code/app-store-review.3.txt?raw'

export const appStoreReview: Note = {
  id: 'app-store-review',
  project: '우리가족백신수첩',
  title: 'App Store 심사 거부 4건 — 코드 2건, 문구·소명 2건',
  oneLine: 'Apple 로그인(4.8) · 권한 설명(5.1.1) · 인증 근거(2.1) · 의료정보 출처(1.4.1). 거부가 버그라기보다 설명 요구인 경우가 많았다. 전건 대응해 정식 출시, 과정은 블로그에 기록.',
  period: '2025.11 – 2025.12',
  problem: [
    '소셜 로그인만 있고 동등한 프라이버시 로그인이 없다(4.8). 권한 설명 문구가 포괄적이다(5.1.1). 강한 본인인증을 쓰는 이유와 수집 정보 설명이 부족하고 데모 영상을 요구한다(2.1). 의료 정보 출처가 없다(1.4.1).',
  ],
  options: [
    { name: 'Apple 로그인: 네이티브 플러그인', summary: '앱에선 간단하지만 웹과 흐름이 갈라진다. 기존 소셜 로그인(code 방식)과 백엔드 처리가 달라진다.' },
    { name: 'Apple 로그인: 웹 OAuth(code) + 앱은 인앱 브라우저 → 딥링크 복귀', summary: '카카오·네이버와 같은 code 흐름. 백엔드는 identityToken 검증만 추가.', chosen: true },
  ],
  steps: [
    '4.8: Apple 웹 OAuth. 앱은 인앱 브라우저로 인가 페이지를 열고 정적 callback 페이지 → 커스텀 스킴으로 앱 복귀. 백엔드가 code로 identityToken을 받아 검증, 기존 계정과 연결(본인인증 연동 가입 분기 포함).',
    '5.1.1: Info.plist 권한 문구를 「왜 + 무엇을 위해」 구조로 재작성(위치 · 카메라 · 사진).',
    '2.1: 실기기 녹화 영상 + Resolution Center 영문 답변. Why strong auth(의료 기록 조회에 본인 확인 필요) / What data / What after. 한국어 원문도 보관해 재제출 때 재사용.',
    '1.4.1: 의료 콘텐츠 전수 조사 → 10여 화면에 공식 출처(질병관리청 예방접종도우미) 링크 + 「진단·치료 대체 아님」 면책 문구.',
    '결과: 4건 전부 통과, 정식 출시.',
  ],
  blocks: [
    { title: '4건 요약 — 사유 · 대응 · 성격', lang: 'text', source: table, note: '코드 수정은 2건. 나머지는 문구와 소명.' },
    { title: 'Info.plist 전·후 · 출처 푸터', lang: 'text', source: plist, note: '전: 「위치 정보를 확인하기 위해」. 후: 무엇을 위해 쓰는지가 문장 안에 있다.' },
    { title: 'Apple 로그인 — 웹 OAuth + 딥링크 복귀', lang: 'ts', source: apple, note: '앱은 Browser.open(인앱 브라우저), 웹은 location.replace. 나머지는 같다.' },
  ],
  points: [
    '거부 4건 중 코드는 2건. 「거부 = 버그」가 아니라 「설명 요구」가 많다. 답변 템플릿과 영상을 미리 준비하면 재제출이 빨라진다.',
    'Apple 로그인을 기존 소셜 로그인과 같은 code 흐름에 얹었다. 앱/웹 차이는 인가 페이지를 여는 방법과 돌아오는 방법뿐.',
    'Purpose String은 「왜 + 무엇을 위해」. 심사 기준이 아니라도 사용자가 권한을 허용할 이유가 된다.',
  ],
  limits: [
    'Sign in with Apple을 나중에 넣어서 같은 사람이 카카오 계정과 Apple 계정을 따로 가질 수 있다. 계정 연결 흐름이 필요했다. 처음 설계부터 넣는 게 맞다.',
    '블록 3의 state 생성·검증은 공개본에서 보강한 부분이다. 처음 구현은 app/web 구분값에 집중했고, 난수 검증은 뒤에 개선 항목으로 올렸다.',
    '블로그 글에는 일반론으로 네이티브 플러그인을 소개했다. 실제 앱은 웹 OAuth + 딥링크다.',
  ],
  questions: [
    { q: '4건 중 코드 수정이 필요했던 건?', a: '4.8(Apple 로그인)과 1.4.1(화면별 출처 링크). 5.1.1은 문구, 2.1은 영상·소명.' },
    { q: 'Sign in with Apple을 왜 처음부터 넣어야 하나?', a: '나중에 넣으면 같은 사람이 카카오 계정과 Apple 계정을 따로 갖게 돼 계정 통합이 문제다. Apple은 이메일을 숨길 수 있어 이메일로 묶기도 어렵다.' },
    { q: '2.1 데모 영상은 왜 실기기인가?', a: '시뮬레이터 영상은 받지 않는다. 본인인증 흐름은 실기기에서만 재현된다.' },
  ],
  related: ['spa-post-callback', 'auth-return-flow'],
}
