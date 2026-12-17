import type { Note } from './types'
import resources from './code/i18n-locales.1.txt?raw'
import init from './code/i18n-locales.2.txt?raw'
import switching from './code/i18n-locales.3.txt?raw'

export const i18nLocales: Note = {
  id: 'i18n-locales',
  project: 'VD-IMS',
  title: 'i18next 10개 로케일',
  oneLine: '5개 언어를 새로 넣고(키 약 3,800개) 언어 전환·복원·API 언어 헤더까지 한 흐름으로 묶었다.',
  period: '2024.06 – 2024.11',
  problem: [
    '다국어 사용자가 있는 관리 시스템이라 화면 전체가 10개 언어로 보여야 했다. 로케일마다 약 3,100줄의 번역 파일을 채우고, 이후 화면을 만들 때마다 번역 키를 붙여야 했다.',
    'Module Federation 리모트마다 i18next 인스턴스가 따로 있어(패키지가 shared 목록에 있어도 초기화된 인스턴스는 리모트별), 호스트에서 changeLanguage를 불러도 리모트는 모른다.',
  ],
  steps: [
    'resources.ts에 로케일 10개를 한 곳에 등록하고 supportedLanguages 튜플로 타입을 만든다.',
    '초기화는 한 번만. fallbackLng를 한국어로 둬서 번역이 없는 키도 빈칸이 되지 않는다.',
    '헤더에서 언어를 고르면 localStorage에 저장하고 새로고침으로 리모트까지 한 번에 맞춘다. 앱 시작 때 저장된 언어를 복원하고 html lang도 맞춘다.',
    'API 요청에도 언어를 헤더로 실어 서버 메시지도 같은 언어로 온다.',
  ],
  blocks: [
    { title: '로케일 등록', lang: 'ts', source: resources, note: '10개 중 5개(de·es·et·fr·nl)를 본인이 새로 넣고 ja·ru를 보강했다.' },
    { title: '초기화 — 한 번만', lang: 'ts', source: init, note: '마지막 전역 노출은 동료가 추가한 리모트 언어 전환 다리.', credit: 'i18next 도입과 리모트 언어 전환 다리는 동료 작성.' },
    { title: '언어 전환 · 복원 · API 헤더', lang: 'ts', source: switching, note: '새로고침은 가장 단순하고 확실한 방법이지만 입력 중인 내용이 사라진다.' },
  ],
  points: [
    'supportedLanguages를 as const 튜플로 두면 SupportedLanguage 타입이 따라온다. 로케일을 하나 추가할 때 등록 지점이 한 곳이다.',
    'fallbackLng는 「번역 누락을 사용자에게 보이지 않게」 하는 안전망이다. 누락을 찾는 것은 별도 검사 스크립트의 몫.',
    '화면 언어와 서버 메시지 언어가 다르면 사용자는 혼란스럽다. 요청 헤더에 언어를 실어 서버도 같은 언어로 답하게 한다.',
  ],
  limits: [
    '언어 전환이 새로고침이다. 리모트마다 i18next 인스턴스가 있어 changeLanguage가 호스트에만 반영되기 때문. 입력 중인 내용이 사라진다.',
    '근본 해결은 i18next를 MF shared singleton으로 올리는 것. 다음 프로젝트(PV-IMS)는 그렇게 설계했다.',
  ],
  questions: [
    { q: '왜 새로고침인가?', a: 'MF 리모트마다 i18next 인스턴스가 따로 있어 changeLanguage가 호스트에만 반영된다. 새로고침이 가장 단순하고 확실했다. 한계는 입력 중 내용이 사라지는 것. 근본 해결은 i18next를 shared singleton으로 올리는 것이고, 다음 프로젝트에서는 그렇게 했다.' },
    { q: '본인 몫은 어디까지인가?', a: '도입은 동료가 했고, 본인은 5개 언어를 새로 넣고(키 약 3,800개) 이후 화면마다 번역 키를 붙였다.' },
  ],
  cases: ['mf'],
  related: ['token-refresh'],
  authorship: 'i18next 도입·전역 사용과 리모트 언어 전환 다리는 동료. 5개 로케일 신규(각 약 3,100줄) + ja·ru 보강 + resources 등록 + 헤더 언어 전환은 본인. 이후 화면 개발 때마다 번역 키 추가는 본인 다수. 로케일 10개 · 한국어 기준 키 3,779개 · useTranslation을 쓰는 화면 파일 107개.',
}
