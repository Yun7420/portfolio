import type { CaseStudy } from '../../data'

/** 적용 내용 표 — 왼쪽 항목, 오른쪽 내용 */
export function DetailsTable({ details }: { details: NonNullable<CaseStudy['details']> }) {
  return (
    <div className="mt-10">
      <p className="text-[15px] font-semibold">{details.title}</p>
      <dl className="mt-4 divide-y divide-line border-y border-line">
        {details.rows.map(([k, v]) => (
          <div key={k} className="grid gap-1 py-3.5 sm:grid-cols-[12rem_1fr] sm:gap-6">
            <dt className="text-[14px] text-subtle">{k}</dt>
            <dd className="text-[14.5px] leading-relaxed">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
