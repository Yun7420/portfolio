import { FlaskConical } from 'lucide-react'
import type { CaseStudy } from '../../data'

/** 머리 — 번호·프로젝트·기간, 큰 제목, 한 문장, 숫자 네 개, 측정 조건 열기 */
export function CaseHeader({ c, index, onOpenEvidence }: { c: CaseStudy; index: number; onOpenEvidence: () => void }) {
  return (
    <header className="relative pt-12 pb-14">
      <div aria-hidden className="pointer-events-none absolute -top-24 -left-32 size-96 rounded-full bg-brand/10 blur-[100px]" />
      <p className="relative text-sm text-muted">
        <span className="num font-mono text-subtle">{String(index + 1).padStart(2, '0')}</span>
        <span className="mx-2 text-subtle">·</span>
        {c.project} · {c.period}
      </p>
      <h1 className="relative mt-5 max-w-3xl text-[32px] leading-[1.25] font-bold tracking-[-0.03em] sm:text-[48px] sm:leading-[1.15]">{c.title}</h1>
      <p className="relative mt-6 max-w-2xl text-[17px] leading-[1.75] text-muted sm:text-lg">{c.oneLine}</p>

      <dl className="relative mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 lg:grid-cols-4">
        {c.kpis.map((k) => (
          <div key={k.label}>
            <dt className="text-[14px] text-subtle">{k.label}</dt>
            <dd className="mt-2 flex flex-wrap items-baseline gap-x-2">
              {k.before && <span className="num text-[16px] text-subtle">{k.before} →</span>}
              <span className="num text-2xl font-bold tracking-tight text-brand">{k.after}</span>
            </dd>
            {(k.delta || k.hint) && <dd className="mt-1 text-[14px] text-muted">{k.delta ?? k.hint}</dd>}
          </div>
        ))}
      </dl>
      <button onClick={onOpenEvidence} className="relative mt-8 inline-flex items-center gap-1.5 text-[14px] text-muted underline-offset-4 hover:text-brand hover:underline">
        <FlaskConical size={14} /> 이 숫자는 어떻게 쟀나요 — 측정 조건 {c.conditions.length}가지
      </button>
    </header>
  )
}
