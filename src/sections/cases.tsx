import { cases } from '../data/cases'
import { Section } from '../ui'

export function Cases() {
  return (
    <Section id="work" title="대표 사례">
      <ol className="divide-y divide-rule">
        {cases.map((c) => (
          <li key={c.id} className="py-6 first:pt-0 last:pb-0">
            <a href={`#/case/${c.id}`} className="group grid gap-x-8 gap-y-1 sm:grid-cols-[1fr_auto]">
              <div className="min-w-0">
                <p className="num text-[13.5px] text-ink-3">
                  {c.project} · {c.period}
                </p>
                <h3 className="mt-1 text-[18px] font-semibold tracking-[-0.01em] group-hover:text-accent">{c.title}</h3>
                <p className="mt-1.5 text-[15.5px] leading-[1.75] text-ink-2">{c.oneLine}</p>
              </div>
              <div className="num sm:text-right">
                <p className="text-[18px] font-semibold tracking-[-0.01em]">{c.kpis[0].after}</p>
                <p className="text-[13px] text-ink-3">{c.kpis[0].label}</p>
              </div>
            </a>
          </li>
        ))}
      </ol>
    </Section>
  )
}
