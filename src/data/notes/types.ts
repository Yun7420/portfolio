/**
 * 코드 노트 — 실무에서 쓴 코드를 다시 꺼내 보고 학습하기 위한 기록.
 * 회사 코드는 원문 그대로 싣지 않는다. 구조·흐름·주석은 유지하고 이름·경로·식별자만 바꾼 일반화본이다.
 */
export type CodeBlock = {
  title: string
  lang: 'ts' | 'tsx' | 'js' | 'json' | 'text'
  source: string
  /** 코드 아래에 붙는 한 줄 설명 */
  note?: string
  /** 동료가 먼저 쓴 코드를 바탕으로 했을 때 */
  credit?: string
}

export type Note = {
  id: string
  project: string
  title: string
  oneLine: string
  period: string
  problem: string[]
  options?: { name: string; summary: string; chosen?: boolean }[]
  steps: string[]
  blocks: CodeBlock[]
  /** 면접에서 설명할 코드 포인트 */
  points: string[]
  limits: string[]
  questions: { q: string; a: string }[]
  /** 관련 대표 사례 id */
  cases?: string[]
  /** 관련 노트 id */
  related?: string[]
  /** 본인이 쓴 코드와 팀 코드의 경계 */
  authorship?: string
}
