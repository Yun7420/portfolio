import { cases } from '../data/cases'
import { Section } from '../ui'

/** 대표 사례 — 얇은 선으로만 나눈 2열 격자. 칸마다 대표 숫자 · 제목 · 한 줄 */
export function Cases() {
  return (
    <Section id="work" title="대표 사례">
      <ol className="grid gap-px overflow-hidden rounded-lg border border-rule bg-rule sm:grid-cols-2">
        {cases.map((c) => (
          <li key={c.id} className="bg-paper last:odd:sm:col-span-2">
            <a href={`#/case/${c.id}`} className="group flex h-full flex-col p-6 transition-colors hover:bg-paper-2">
              <p className="num text-[13px] text-ink-3">
                {c.project} · {c.period}
              </p>
              <p className="num mt-5 text-[30px] font-semibold tracking-[-0.02em]">{c.kpis[0].after}</p>
              <p className="num text-[13px] text-ink-3">
                {c.kpis[0].before ? `${c.kpis[0].before} → ${c.kpis[0].after} · ` : ''}
                {c.kpis[0].label}
              </p>
              <h3 className="mt-5 text-[17px] font-semibold tracking-[-0.01em] group-hover:text-accent">{c.title}</h3>
              <p className="mt-1.5 text-[14.5px] leading-[1.7] text-ink-2">{c.oneLine}</p>
            </a>
          </li>
        ))}
      </ol>
    </Section>
  )
}
