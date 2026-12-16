import type { Note } from './types'
import tree from './code/feature-folder.1.txt?raw'
import barrel from './code/feature-folder.2.txt?raw'
import paths from './code/feature-folder.3.txt?raw'
import tailwind from './code/feature-folder.4.txt?raw'

export const featureFolder: Note = {
  id: 'feature-folder',
  project: 'VD-IMS',
  title: 'Feature 폴더 · Barrel Export · Path Alias · Tailwind 표준화',
  oneLine: '한 파일 762줄에 몰려 있던 화면을 기능 단위 폴더로 나누고, 폴더 이름만으로 위치를 찾게 했다.',
  period: '2024.04 – 2024.10',
  problem: [
    '한 화면 코드가 페이지 파일 하나(762줄)에 몰려 있고, import 경로가 ../../../로 길어 파일을 찾고 옮기기 어려웠다.',
    '스타일은 styled-components·emotion·Tailwind가 섞여 있었다.',
  ],
  steps: [
    '기능 하나를 한 폴더에 api/ · components/ · hooks/ · store/ · utils/ · 상세 · 템플릿으로 모으고, 폴더마다 index.ts(Barrel)를 둬서 바깥에서는 폴더 이름으로만 가져다 쓴다.',
    'Path Alias로 절대 경로. 상대 경로 ../../../ 대신 @app/*, @shared/*.',
    '리모트마다 같은 Tailwind 설정(토큰)을 공용 함수 하나로 만든다.',
    '이 표준 위에서 레거시 화면(재고·홈 대시보드·이상반응·전체 접종 현황)을 리모트로 옮겨 정리하고, 안 쓰는 의존성 27개를 제거했다.',
  ],
  blocks: [
    { title: '기능 폴더 구조', lang: 'text', source: tree, note: '한 기능의 모든 것이 한 폴더 안에. 바깥은 폴더 이름만 안다.' },
    { title: 'Barrel — 폴더의 바깥 입구', lang: 'ts', source: barrel, note: '기능 내부에서는 상대 경로, 바깥에서만 Barrel로 들어온다.' },
    { title: 'Path Alias', lang: 'json', source: paths, credit: '동료가 먼저 잡은 설정. 본인은 이 위에서 기능 폴더·Barrel 구조로 리모트를 만들었다.' },
    { title: '리모트 공용 Tailwind 설정', lang: 'js', source: tailwind, credit: '공용 함수는 동료 작성. 본인은 리모트를 만들 때마다 이 설정을 적용했다.' },
  ],
  points: [
    'Barrel은 「어디 있나」를 폴더 이름으로 고정하는 장치다. 내부 파일을 옮겨도 바깥 import가 바뀌지 않는다.',
    'Barrel의 비용은 번들 비대와 순환 참조다. 기능 내부에서는 상대 경로, 바깥에서만 Barrel이라는 원칙으로 줄인다.',
  ],
  limits: [
    'Barrel을 export *로 쓰면 순환 참조·트리 셰이킹 문제가 생길 수 있다. 다른 프로젝트(안심예방접종 통합서비스)에서 디자인 시스템 Barrel 때문에 첫 화면 JS의 63%가 실리는 문제를 실제로 겪고 고쳤다.',
    '업무 화면 리모트(21개)는 styled-components 0건으로 전환했지만, 관리자 셸의 공통 프레임(헤더·사이드메뉴·에러 페이지 등)에는 styled 파일이 남아 있다. 운영 중인 서비스라 화면 단위로 검증하며 옮기는 점진 전환을 택했다.',
  ],
  questions: [
    { q: 'Barrel Export의 단점은?', a: '한 파일만 써도 묶음 전체를 끌어올 수 있어 번들이 커지고, 순환 참조가 생긴다. 그래서 기능 내부에서는 상대 경로, 바깥에서만 Barrel로 들어오게 하는 게 원칙이다. 디자인 시스템 Barrel 때문에 첫 화면 JS 63%를 겪고 고친 경험과 이어진다.' },
    { q: 'styled-components를 왜 걷어내나?', a: '런타임에 스타일을 만드는 비용과 라이브러리 혼재 때문이다. 리모트마다 같은 토큰을 쓰려면 Tailwind 설정 하나를 공유하는 게 단순하다.' },
  ],
  cases: ['bundle'],
  related: ['rerender-scope'],
  authorship: 'Path Alias와 공용 Tailwind 설정은 동료가 처음 만들었다. 본인은 그 표준 위에서 기능 폴더·Barrel 구조로 리모트를 만들고, 레거시 화면 넷을 리모트로 옮기고, 안 쓰는 의존성을 정리했다.',
}
