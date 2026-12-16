/**
 * 대표 사례 — 문제 → 선택지 → 적용 → 검증 → 한계.
 * 회사 코드 원문은 옮기지 않는다(코드 조각은 패턴만 보여 주는 새 예시).
 * 도메인·API 주소·측정 ID·기관명·서버 정보는 넣지 않는다. 숫자는 측정값만, 조건과 함께.
 */
import { bundle } from './bundle'
import { rum } from './rum'
import { usage } from './usage'
import { dedupe } from './dedupe'
import { mf } from './mf'
import type { CaseStudy } from './types'

export * from './types'

export const cases: CaseStudy[] = [bundle, rum, usage, dedupe, mf]
export const findCase = (id: string) => cases.find((c) => c.id === id)
