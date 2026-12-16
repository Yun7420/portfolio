/**
 * 대표 사례 — 문제 → 선택지 → 적용 → 검증 → 한계.
 *
 * 공개 규칙 (scripts/check-public.mjs 가 한 번 더 검사)
 * - 회사 코드 원문을 옮기지 않는다. 코드 조각은 패턴만 보여 주도록 새로 쓴 예시다.
 * - 도메인·API 주소·측정 ID·기관명·서버 정보·설정 파일은 넣지 않는다.
 * - 숫자는 실제로 측정한 값만, 측정 조건과 함께.
 */

import { bundle } from './bundle'
import { rum } from './rum'
import { usage } from './usage'
import { dedupe } from './dedupe'
import { mf } from './mf'
import type { CaseStudy } from './types'

export * from './types'

/** 읽는 순서 = 목록 순서 */
export const cases: CaseStudy[] = [bundle, rum, usage, dedupe, mf]
