/** 조건부 class 이어 붙이기 — false·null 은 건너뛴다 */
export const cn = (...v: (string | false | null | undefined)[]) => v.filter(Boolean).join(' ')
