import type { Note } from './types'
import flow from './code/i18n-lazy.1.txt?raw'
import index from './code/i18n-lazy.2.txt?raw'
import wiring from './code/i18n-lazy.3.txt?raw'

export const i18nLazy: Note = {
  id: 'i18n-lazy',
  project: '안심예방접종 통합서비스',
  title: 'i18n 지연 로딩 — 쓰는 언어 1개만 받고, 언어가 바뀌면 서버 데이터도 다시',
  oneLine: '10개 언어 JSON을 전부 싣던 초기 번들에서 현재 언어만 남겨 -38%. 언어 변경 이벤트 한 곳에서 react-query 캐시를 무효화해 서버의 언어별 텍스트도 따라 바뀌게 했다.',
  period: '2026.07 – 2026.10',
  problem: [
    '번들: locales/index.ts가 10개 언어 JSON을 전부 static re-export해서, 한국어 사용자도 첫 접속에 10개 언어(언어당 ~24KB gzip)를 다 받았다. 번들 분석에서 초기 번들의 큰 덩어리로 확인.',
    '데이터: 서버 응답에도 언어별 텍스트가 있고 요청마다 언어 헤더를 보낸다. 그런데 언어를 바꿔도 이미 받은 react-query 캐시는 옛 언어 그대로라, 화면의 고정 문구만 바뀌고 서버 데이터는 안 바뀌었다.',
  ],
  options: [
    { name: '언어별 빌드를 따로', summary: '배포가 10배. 언어 전환마다 다른 배포본으로 이동.' },
    { name: '번역 파일을 서버에서(i18next-http-backend)', summary: '서버 설정·캐시 헤더 관리가 따로 필요.' },
    { name: '번들러 동적 import로 언어별 chunk 분리', summary: 'i18next-resources-to-backend. 배포 구조를 안 바꾸고 번들러가 알아서 쪼갠다.', chosen: true },
    { name: '화면마다 언어를 queryKey에', summary: '빠뜨리기 쉽고 화면 수만큼 수정.' },
    { name: '언어 변경 이벤트에서 캐시 전체 무효화', summary: '한 곳만 고치면 된다.', chosen: true },
  ],
  steps: [
    'resourcesToBackend((language) => import(`./locales/${language}/common.json`)). 처음 쓰는 언어만 받는다. partialBundledLanguages · ns · defaultNS를 명시해 지연 로딩 상태에서도 안정적으로 동작.',
    '저장된 언어(localStorage)를 첫 언어로. 지원 언어인지 타입 가드로 확인하고 아니면 ko.',
    'subscribeLanguageChange를 createAppQueryClient 안에서 구독해 queryClient.invalidateQueries(). 화면에 떠 있는 쿼리는 즉시 새 언어로 재요청, 나머지는 stale 표시 → 다음 마운트 때 새 언어로.',
    '(동료) html lang을 현재 언어와 맞춰 일본어·중국어 폰트 fallback이 첫 페인트부터 적용.',
    '검증. 적용 전 / i18n / i18n+라우트 분할 세 버전을 같은 환경에서 빌드해 Lighthouse 모바일 5회 중앙값 비교. i18n만으로 초기 번들 gzip 575KB → 357KB(-38%), LCP·TTI 각 0.8초 단축. 언어 전환 시 ~24KB 1회 추가 로드.',
  ],
  blocks: [
    { title: '흐름 — 시작 · 언어 변경', lang: 'text', source: flow, note: '언어 변경 한 번에 두 가지가 따라온다. html lang과 서버 데이터.' },
    { title: 'i18n/index.ts — 초기화 · 저장 · 변경 구독', lang: 'ts', source: index, note: 'html lang 동기화(마지막 블록)는 동료 작성. 나머지는 본인.' },
    { title: '지운 자리와 연결 — locales/index.ts · query-client', lang: 'ts', source: wiring, note: '왜 지웠는지를 그 자리에 남겨 두면 누가 다시 static import를 넣는 일을 막는다.' },
  ],
  points: [
    'useSuspense: false. 언어 JSON을 받는 동안 화면을 멈추지 않는다. 대신 잠깐 이전 언어가 보일 수 있다(한계).',
    '언어 변경을 구독하는 곳이 query-client 생성 함수 안이다. 쿼리 클라이언트와 i18n이 서로를 모르게 두고, 연결은 한 줄.',
    '타입 가드 isSupportedLanguage로 localStorage의 낡은 값(지원 중단 언어)을 걸러 ko로 떨어진다.',
  ],
  limits: [
    '언어를 바꾸는 순간 그 언어 JSON(~24KB)을 처음 받는 동안 잠깐 이전 언어(또는 키)가 보일 수 있다.',
    '캐시 전체 무효화는 단순하지만 언어와 무관한 쿼리까지 다시 부른다. 언어별 텍스트가 섞인 쿼리가 대부분이라 감수했다.',
    'i18n 초기 세팅과 html lang 동기화는 동료 작업. 본인 몫은 지연 로딩 분리와 언어 변경 시 데이터 재조회.',
  ],
  questions: [
    { q: '왜 http-backend가 아니라 동적 import?', a: '번역 파일을 따로 서빙하고 캐시 설정할 필요 없이 번들러가 해시 붙은 chunk로 만들어 줘서 배포 구조를 안 바꾼다. 언어 전환은 드물어서 그때 24KB 한 번 받는 비용은 작다.' },
    { q: '언어를 바꿨는데 서버 데이터가 안 바뀌면?', a: '쿼리 키에 언어가 없어서 캐시가 옛 언어를 준다. 언어 변경 이벤트에서 캐시를 무효화해 한 곳에서 해결했다.' },
    { q: '전부 무효화하면 요청이 몰리지 않나?', a: '즉시 재요청되는 건 화면에 떠 있는(active) 쿼리뿐이다. 나머지는 stale 표시만 되고 다음 마운트 때 받는다.' },
  ],
  cases: ['bundle'],
  related: ['i18n-locales', 'query-options'],
}
