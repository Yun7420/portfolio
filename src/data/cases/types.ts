export type Kpi = {
  label: string
  before?: string
  after: string
  delta?: string
  hint?: string
}

export type Option = {
  name: string
  summary: string
  pros: string[]
  cons: string[]
  chosen?: boolean
}

export type FlowStep = { title: string; detail: string; tone?: 'muted' | 'brand' | 'warn' }

export type BarSeries = {
  kind: 'bars'
  title: string
  unit: string
  /** 작을수록 좋은 지표면 true (막대 색 규칙은 같고, 설명 문구만 달라짐) */
  lowerIsBetter?: boolean
  items: { label: string; value: number; display?: string; stage: 'before' | 'mid' | 'after' }[]
}

export type RatingSeries = {
  kind: 'rating'
  title: string
  rows: { label: string; good: number; ni: number; poor: number; sample?: string }[]
}

export type Chart = BarSeries | RatingSeries

export type CaseStudy = {
  id: string
  project: string
  title: string
  oneLine: string
  period: string
  kpis: Kpi[]
  problem: string[]
  options?: Option[]
  flow: { caption: string; steps: FlowStep[] }
  code?: { title: string; lang: string; note: string; source: string }
  /** 예시 코드 대신 실제(일반화) 코드가 있는 코드 노트 id — 「어떻게 했나」 아래에 링크로 */
  codeNotes?: string[]
  details?: { title: string; rows: [string, string][] }
  /** 운영 배포 뒤 무엇을 어떻게 점검했나 — 숫자 없이 과정만. 「결과」 맨 위에 표로 */
  ops?: { title: string; rows: [string, string][] }
  charts: Chart[]
  conditions: string[]
  limits: string[]
  questions: { q: string; a: string }[]
}
