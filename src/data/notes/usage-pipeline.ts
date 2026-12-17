import type { Note } from './types'
import flow from './code/usage-pipeline.1.txt?raw'
import inject from './code/usage-pipeline.2.txt?raw'
import gtag from './code/usage-pipeline.3.txt?raw'
import tracker from './code/usage-pipeline.4.txt?raw'
import filters from './code/usage-pipeline.5.txt?raw'

export const usagePipeline: Note = {
  id: 'usage-pipeline',
  project: 'VD-IMS',
  title: '기관별 사용 통계 기반 — GA4 + 구글 시트 + Looker Studio',
  oneLine: 'GA4에는 숫자 기관 ID만 보내고, 기관명은 보고서 단계에서 시트로 붙인다. 운영 빌드에만 측정 ID, 테스트 기관은 이중 차단.',
  period: '2026.11 – 2026.12',
  problem: [
    'B2B 관리 시스템에서 어느 기관이 무엇을 쓰는지 아무도 몰라 기능 우선순위를 감으로 정하고 있었다.',
    '조건 세 가지. 개인정보 0(이름·생년월일·전화·주소·성별 절대 전송 금지), 내부 테스트 기관 제외, 비개발자가 바로 보는 「기관명 – 메뉴 – 건수」 표.',
  ],
  options: [
    { name: '기관명을 GA4에 직접 보내기', summary: '표는 바로 나오지만 외부 서비스에 기관명이 쌓인다.' },
    { name: 'GA4에는 숫자 ID만, 기관명은 회사 계정 구글 시트에서 보고서 단계에 매핑', summary: '외부로 나가는 정보 최소화. 기관이 늘어도 배포 없이 시트 1줄.', chosen: true },
    { name: '테스트 기관을 프론트에 하드코딩', summary: '계정이 늘 때마다 배포가 필요하다.' },
    { name: '백엔드에 is_test 플래그를 요청해 사용자 속성으로', summary: '계정이 늘어도 배포 0. 보고서 필터로 거른다.', chosen: true },
  ],
  steps: [
    'GA4 속성 설정. 보관 14개월, Google 신호·세부 위치 끔, 보고 ID는 기기 기반(계정 수가 적어 추정치·작은 수 숨김이 생기면 기관별 숫자가 깨진다), 향상된 측정 최소화, 데이터 수정으로 이메일과 URL 쿼리 키 26개 제거(2차 안전망), GTM 미사용(콘솔에서 코드 리뷰 없이 태그가 추가되는 경로 차단).',
    '맞춤 측정기준 6개. 사용자 범위 org_id · is_test · role_type · role_name, 이벤트 범위 feature · page_type.',
    '빌드 플러그인으로 운영 release 배포에만 GA 스니펫을 주입. 파일럿도 NODE_ENV=production이라 env 분기로는 못 거르므로 배포 워크플로 단위로 분리. send_page_view:false와 첫 page_location을 루트로 둬서 자동 page_view가 실제 주소(쿼리 포함)를 보내지 못하게 한다.',
    'gtag 래퍼. 운영(gtag 주입) 또는 디버그 플래그일 때만 동작하고, 전송 실패가 화면을 막지 않도록 try/catch. 디버그 플래그를 켜면 개발 서버에서도 무엇이 나가는지 콘솔로 확인한다.',
    '전역 추적기. 로그인 응답의 기관 ID·테스트 여부·권한을 사용자 속성으로 한 번, 화면 이동마다 실제 주소 대신 라우트 패턴(/records/[id])으로 page_view. 기능 플래그 Provider 바깥에 둬서 그 라이브러리를 바꾸거나 지워도 통계가 같이 사라지지 않게.',
    '구글 시트 「기관_매핑」(org_id 일반 텍스트 · 기관명 · 기관 종류) → Looker Studio에서 GA4와 레프트 아우터 조인 → 표 A 메뉴 진입(page_view)과 표 B 실제 사용(feature_use) 분리 → 커뮤니티 시각화 끔.',
    '테스트 기관 이중 차단. 백엔드 is_test가 아직 운영에 없고 배포일도 미정이라, 프론트가 먼저 나가면 unknown으로 들어와 필터를 통과한다. 시트에 테스트 기관을 「테스트」로 적고 「기관 종류 = 테스트 제외」 필터를 더해 배포 순서와 무관하게 실기관만 집계.',
    '운영 뒤. 첫 데이터에서 한 기관만 보여 복사본 표에서 필터를 하나씩 풀어 원인 특정(호스트 조건이 www 주소 하나만 포함 → OR로 수정). 경로·기능 키를 한글 이름으로 바꾸는 매핑 85개를 화면 코드의 i18n 제목에서 추출해 시트와 계산 필드로(배포 0). 기간 기본값 「배포일 ~ 어제」, 매주 수요일 메일 전용 요약 페이지.',
  ],
  blocks: [
    { title: '흐름 — GA4 속성 → 구글 시트 → Looker 표', lang: 'text', source: flow, note: 'GA4 안에는 숫자 ID뿐. 기관명은 시트에서 보고서 단계에 붙는다.' },
    { title: '운영 빌드에만 GA 주입 — 빌드 플러그인', lang: 'js', source: inject, note: '측정 ID는 release 배포 워크플로에만 있다. 형식이 틀리면 빌드가 실패한다.' },
    { title: 'gtag 래퍼', lang: 'ts', source: gtag, note: 'isAnalyticsEnabled가 첫 관문. 개발 서버에서는 메모장조차 만들지 않는다.' },
    { title: '전역 추적기', lang: 'tsx', source: tracker, note: 'useMatches로 라우트 handle의 pattern을 꺼내 실제 주소 대신 보낸다.' },
    { title: '테스트 기관 이중 차단 — 필터 2겹의 동작', lang: 'text', source: filters, note: '백엔드 값이 unknown이어도 실기관은 집계되고 테스트만 빠진다. 필터는 표시만 거르고 GA4 원본은 그대로.' },
  ],
  points: [
    '「외부로 나가는 정보 최소화」를 구조로 만든다. 기관명·개인정보는 애초에 전송 경로에 없고, 조인은 회사 계정 안에서 한다.',
    '보고서 품질 장치를 백엔드 의존 1겹 + 시트 기반 1겹으로 이중화하면 팀 간 배포 일정이 맞지 않아도 숫자가 깨지지 않는다.',
    '이벤트 이름 필터는 필수. 없으면 session_start·user_engagement·scroll·first_visit 같은 자동 이벤트가 「이벤트 수」에 섞여 진입·사용·자동을 구분할 수 없다.',
    '운영 빌드 판별을 NODE_ENV가 아니라 배포 워크플로로 한다. 파일럿·스테이지도 production 빌드이기 때문.',
  ],
  limits: [
    '시트에 없는 새 기관(종류 빈칸)이 제외 필터에 걸리지 않는지는 운영 데이터로 계속 확인해야 한다.',
    'Looker Studio 혼합에서 세 번째 표는 바로 왼쪽 표로만 조인되어, 이름 매핑은 시트 정본 + 차트 계산 필드 CASE로 나눠 들었다.',
    '이벤트 수 = API 호출 수라 판단 지표로는 사용 기관 수(CTD)를 쓴다.',
    'BigQuery는 쓰지 않았다(호출량 과금 구조 회피). 무료 범위 안에서 설계.',
  ],
  questions: [
    { q: '왜 기관명을 GA4에 안 보내나?', a: '외부 서비스에 쌓이는 정보를 최소화하려고. 숫자 ID만 보내고 기관명은 회사 계정 시트에서 보고서 단계에 붙이면, 기관이 늘어도 배포 없이 시트 1줄이다.' },
    { q: '테스트 기관은 어떻게 거르나?', a: '프론트 하드코딩이 아니라 백엔드 is_test 플래그를 사용자 속성으로 보내고 보고서에서 거른다. 백엔드 배포가 늦어질 것에 대비해 시트의 기관 종류로도 한 번 더 거른다.' },
    { q: '보고 ID를 기기 기반으로 한 이유는?', a: '계정 수가 적어서, 혼합 보고 ID의 추정치나 작은 수 숨김이 생기면 기관별 숫자가 깨진다.' },
  ],
  cases: ['usage'],
  related: ['usage-from-api', 'token-refresh'],
}
