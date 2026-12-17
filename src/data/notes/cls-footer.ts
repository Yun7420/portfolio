import type { Note } from './types'
import why from './code/cls-footer.1.txt?raw'
import layout from './code/cls-footer.2.txt?raw'

export const clsFooter: Note = {
  id: 'cls-footer',
  project: '안심예방접종 통합서비스',
  title: 'CLS poor 44.4% → 0% — 늦게 그려지는 본문에 밀리던 푸터를 첫 화면 밖으로',
  oneLine: '실사용자 데이터의 원인 요소(debug_target)에서 모바일 CLS poor의 86%가 푸터임을 특정. 본문을 최소 한 화면 높이로 잡아 푸터가 처음부터 화면 밖에 있게 했다. 수정 전후 각 13일, poor 44.4% → 0%.',
  period: '2026.11',
  problem: [
    '번들 개선 배포 뒤 1차 측정에서 LCP · INP는 좋아졌는데 CLS는 그대로였다(poor 43.7% → 44.4%).',
    '페이지 데이터가 늦게 그려지는 동안 본문이 거의 비어 있어 푸터가 첫 화면에 보이고, 데이터가 도착하면 본문이 커지며 푸터가 아래로 밀렸다. 이 이동이 CLS로 잡혔다.',
  ],
  options: [
    { name: '본문 자리에 스켈레톤', summary: '화면마다 높이를 맞춰야 하고, 스켈레톤과 실제 높이가 다르면 여전히 밀린다.' },
    { name: '푸터를 position fixed', summary: '본문 끝을 가린다. 화면마다 하단 여백을 다시 잡아야 한다.' },
    { name: '본문 래퍼에 min-h-full', summary: '푸터가 처음부터 첫 화면 밖. 화면 밖으로의 이동은 CLS에 안 들어간다. 화면 코드 수정 0.', chosen: true },
  ],
  steps: [
    'Outlet을 감싸는 div에 min-h-full. 본문이 비어 있어도 최소 한 화면 높이라 푸터가 첫 화면 밖에 있다.',
    '푸터를 숨기는 화면(상담 · 전체화면)은 h-full로 두어 자식의 min-h-full이 지금처럼 main 높이를 기준으로 잡히게 한다.',
    '감싸는 div는 항상 두고 클래스만 바꾼다. 조건에 따라 div를 넣었다 뺐다 하면 전체화면 전환 때 페이지가 다시 마운트된다.',
    '푸터 표시 조건을 showFooter 한 곳으로 모았다. 래퍼 클래스와 푸터 렌더가 같은 조건을 본다.',
    '1차 비교 기간이 오염되지 않도록 다음 배포로 분리해 운영에 냈다. 배포 전후 각 13일 비교.',
  ],
  blocks: [
    { title: '왜 밀렸나 — 수정 전·후 구조', lang: 'text', source: why, note: 'CLS는 뷰포트 안에서 보이던 요소의 이동만 센다. 처음부터 밖에 있으면 0.' },
    { title: 'app-layout.tsx — 수정 후', lang: 'tsx', source: layout, note: '바뀐 줄은 세 곳. showFooter 한 줄, 래퍼 div, 푸터 조건.' },
  ],
  points: [
    '수정이 레이아웃 한 파일이다. 화면 42개를 건드리지 않았다.',
    '래퍼를 항상 두고 클래스만 바꾼다. React는 트리 구조가 바뀌면 그 아래를 다시 마운트한다. 입력 중이던 폼이 날아갈 수 있다.',
    '수정 자체보다 원인 특정이 핵심이다. web-vitals attribution의 largestShiftTarget을 GA4에 보내 두었기 때문에 "무엇이 밀렸나"를 숫자로 볼 수 있었다.',
  ],
  limits: [
    '사후 표본이 크지 않다(모바일 CLS 이벤트 121건). 건수를 함께 적는다.',
    '데이터가 한 화면보다 짧은 페이지에서는 푸터가 화면 밖에 있어 스크롤해야 보인다. 디자인 쪽과 합의했다.',
  ],
  questions: [
    { q: '왜 CLS 수정을 번들 개선과 같이 안 냈나?', a: '1차(번들 개선) 비교 기간에 섞이면 어느 변경의 효과인지 구분할 수 없다. 다음 배포로 분리했다.' },
    { q: '121건이면 적지 않나?', a: '맞다. 그래서 건수를 같이 적었고, 같은 기간 길이 · 같은 캡처 방식, 그리고 원인 요소(푸터) 자체가 0건이 된 것을 근거로 본다.' },
    { q: '스켈레톤으로는 왜 안 했나?', a: '화면마다 높이를 맞춰야 하고 실제 높이와 다르면 여전히 밀린다. 레이아웃 한 곳에서 끝나는 쪽을 골랐다.' },
  ],
  cases: ['rum'],
  related: ['rum-web-vitals'],
}
