/** 첫 화면의 큰 숫자 — 이력서 맨 위와 같은 세 가지 */
export const proof = [
  { value: '-48%', label: '초기 번들', note: '575KB → 297KB', caseId: 'bundle' },
  { value: '44.4% → 0%', label: '모바일 화면 흔들림(CLS) 불량', note: '실사용자 13일 비교', caseId: 'rum' },
  { value: '76 → 32', label: '화면 이동 요청 수', note: '-58%', caseId: 'dedupe' },
]
