import { hrefCase } from '@/shared'
import { proof } from '../../data'

/** 대표 숫자 세 개 — 카드 없이 글자만 크게, 누르면 그 사례로 */
export function ProofList() {
  return (
    <>
      <dl className="mt-14 grid gap-8 border-t border-line pt-8 sm:grid-cols-3 sm:gap-6">
        {proof.map((p) => (
          <a key={p.caseId} href={hrefCase(p.caseId)} className="group block">
            <dt className="sr-only">{p.label}</dt>
            <dd className="num text-[28px] leading-none font-bold tracking-tight text-fg transition-colors group-hover:text-brand sm:text-[32px]">{p.value}</dd>
            <dd className="mt-3 text-sm text-fg/80">{p.label}</dd>
            <dd className="mt-0.5 text-[14px] text-subtle">{p.note}</dd>
          </a>
        ))}
      </dl>
      <p className="mt-6 text-[14px] text-subtle">숫자는 모두 실제로 측정한 값이고, 측정 조건은 각 사례 안에 적었습니다.</p>
    </>
  )
}
