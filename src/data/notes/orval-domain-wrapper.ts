import type { Note } from './types'
import flow from './code/orval-domain-wrapper.1.txt?raw'
import config from './code/orval-domain-wrapper.2.txt?raw'
import wrapper from './code/orval-domain-wrapper.3.txt?raw'

export const orvalDomainWrapper: Note = {
  id: 'orval-domain-wrapper',
  project: '가도돼멍',
  title: 'OpenAPI → orval 생성 코드를 도메인 래퍼로 감싸기 — 스펙 변경을 한 곳에서 흡수',
  oneLine: '백엔드 openapi.json을 태그별로 생성하고 후처리로 공유 타입을 분리. 생성 코드는 화면에서 직접 쓰지 않고 래퍼가 봉투를 벗기고 이름을 정리한다. 공용 타입 위치가 바뀐 스펙 변경에 래퍼 파일 1곳(import 6줄)만 수정, 화면·스토어 9개 파일 수정 0.',
  period: '2026.07 – 2026.09',
  problem: [
    '백엔드(NestJS) 스펙이 자주 바뀌는데, 화면마다 axios 호출과 응답 타입을 손으로 맞추면 바뀔 때마다 여러 화면을 고쳐야 한다.',
    '생성 코드를 화면에서 바로 쓰면 응답 봉투(data/meta)와 생성 이름(CommentsControllerListParams 같은)이 화면 전체에 퍼진다.',
  ],
  options: [
    { name: '타입을 손으로 작성', summary: '스펙과 어긋나는 걸 사람이 찾아야 한다.' },
    { name: 'openapi-typescript(타입만)', summary: '호출 함수는 여전히 손으로.' },
    { name: 'orval(타입 + 호출 함수) + 도메인 래퍼 한 겹', summary: '생성은 자동, 화면이 보는 이름과 모양은 래퍼가 고정.', chosen: true },
  ],
  steps: [
    'orval 설정: 백엔드 openapi.json을 태그로 나눠(tags-split) web · admin 두 벌 생성. mutator를 customInstance 하나로 두어 토큰·에러 처리는 우리 axios 한 곳.',
    '후처리 스크립트: 생성된 모델 중 한 도메인만 쓰는 타입은 그 도메인 폴더에, 여럿이 쓰는 타입은 shared로 분리.',
    '도메인 래퍼 13개(places · camping · reviews · comments …): types.ts가 생성 타입을 화면용 이름으로 재수출, <도메인>-api.ts가 봉투를 벗기고 페이지 정보 기본값을 채운다.',
    '화면·스토어는 래퍼만 import. 생성 폴더는 직접 참조하지 않는다는 규칙.',
    '실제 변경 1건: 리뷰 API 추가로 PlaceSummaryDto를 두 태그가 공유 → 재생성 때 shared로 이동 → 래퍼 types.ts의 import 경로 6줄 수정 → 이 타입을 쓰는 화면·스토어 9개 파일은 0개 수정.',
  ],
  blocks: [
    { title: '흐름 — 생성 → 후처리 → 래퍼 → 화면, 실제 흡수 사례', lang: 'text', source: flow, note: '필드 이름이 바뀐 사례가 아니라 생성 타입의 위치가 바뀐 사례다. 「래퍼가 생성 코드의 구조 변화를 흡수했다」까지가 사실.' },
    { title: 'orval 설정 · customInstance', lang: 'ts', source: config, note: '생성 코드가 부르는 입구가 하나라 인터셉터 · 토큰 처리를 한 곳에서 한다.' },
    { title: '도메인 래퍼 — types.ts · comments-api.ts · 화면', lang: 'ts', source: wrapper, note: '화면은 commentsApi.list만 안다. 생성 이름 · 봉투 구조는 래퍼 안에 있다.' },
  ],
  points: [
    '래퍼의 역할은 두 가지뿐. 봉투 벗기기와 이름 바꾸기. 로직을 넣지 않아 생성 코드와 1:1로 따라간다.',
    '후처리로 shared를 나눈 덕에 "이 타입을 누가 쓰나"가 폴더 구조로 보인다.',
    '수정 0 사례는 커밋 하나로 증명된다. 바뀐 파일 목록에 화면이 없다.',
  ],
  limits: [
    '생성물에 의존하는 래퍼가 도메인 수만큼 늘어난다(13개). 백엔드 스펙 문서가 틀리면 생성물도 틀리다.',
    '래퍼 밖에서 생성 타입을 직접 import하는 곳이 1곳 남아 있다(펫 정책 배지). 규칙을 lint로 강제하지 않았다.',
    '팀 프로젝트. orval 설정 틀은 동료가 워크스페이스 초기화 때 만들었고, web 설정 · customInstance · 후처리 스크립트 · 래퍼 13개는 본인이 작성.',
  ],
  questions: [
    { q: 'orval 생성물을 화면에서 바로 쓰지 않은 이유는?', a: '응답 봉투 · 이름이 바뀌면 화면 전부를 고쳐야 한다. 래퍼 한 겹이 그 변경을 흡수한다. 실제로 공용 타입 위치가 바뀐 변경에서 래퍼 파일 1곳(import 6줄)만 고쳤다.' },
    { q: '래퍼가 늘어나는 비용은?', a: '도메인 수만큼 파일이 늘고, 생성 코드가 바뀌면 래퍼도 따라 봐야 한다. 대신 그 확인이 한 폴더에서 끝난다.' },
    { q: '래퍼 밖 직접 참조를 어떻게 막나?', a: '지금은 규칙이다. eslint no-restricted-imports로 generated 경로를 막으면 강제할 수 있다.' },
  ],
  related: ['map-command-store', 'query-options'],
}
