/**
 * 대표 사례 목록 — 목록에 필요한 것만 (목록 API 자리).
 * 본문은 pages/case/data 에 따로 있다. 제목·한 문장·기간을 고치면 두 곳을 같이 고친다.
 */
export type CaseSummary = {
  id: string
  project: string
  period: string
  title: string
  oneLine: string
  /** 목록 오른쪽에 크게 보일 숫자 하나 */
  headline: { value: string; label: string }
}

export const caseList: CaseSummary[] = [
  {
    id: 'bundle',
    project: '안심예방접종 통합서비스',
    period: '2026.10',
    title: '초기 로딩 최적화',
    oneLine: '첫 접속에 필요 없는 번역·화면·컴포넌트를 걷어내 초기 번들을 절반으로',
    headline: { value: '-48%', label: '초기 번들' },
  },
  {
    id: 'rum',
    project: '안심예방접종 통합서비스',
    period: '2026.10 — 2026.11',
    title: '실사용자 성능 측정 (RUM)',
    oneLine: '실험실 숫자가 아니라 실제 사용자 폰에서 — 수집을 먼저 배포하고, 원인까지 찾아 고쳤습니다',
    headline: { value: '44.4% → 0%', label: '모바일 CLS 불량' },
  },
  {
    id: 'usage',
    project: 'VD-IMS (빔스)',
    period: '2026.11 — 2026.12',
    title: '개인정보 0의 기관별 기능 사용 통계',
    oneLine: '현장에 가지 않고도 「어느 기관이 무엇을 실제로 쓰는지」 — 코드 한 곳에서, 개인정보 없이',
    headline: { value: '0 / 19', label: '수정한 리모트 코드' },
  },
  {
    id: 'dedupe',
    project: 'VD-IMS (빔스)',
    period: '2026.10',
    title: '화면 이동 중복 요청 제거',
    oneLine: '가장 깔끔해 보이는 수정 대신, 기존 동작을 깨지 않는 수정을 골랐습니다',
    headline: { value: '-58%', label: '화면 이동 요청' },
  },
  {
    id: 'mf',
    project: 'PV-IMS (핌스)',
    period: '2026.11',
    title: 'Module Federation 모노레포 · 변경분 배포',
    oneLine: '같은 질문에 다른 답 — 4명 팀의 어드민은 Turbo, 업무 단위로 나뉘는 시스템은 Module Federation',
    headline: { value: '10초 → 2초', label: 'CI 타입 검사' },
  },
]
