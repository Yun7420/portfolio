import type { ReactNode } from 'react'

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-10 border-t border-rule py-16 sm:py-20">
      <h2 className="text-[22px] font-semibold tracking-[-0.01em]">{title}</h2>
      <div className="mt-8">{children}</div>
    </section>
  )
}

export function Dash({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((t) => (
        <li key={t} className="relative pl-5 text-[16px] leading-[1.8] text-ink-2 before:absolute before:top-[0.95em] before:left-0 before:h-px before:w-2.5 before:bg-rule-2">
          {t}
        </li>
      ))}
    </ul>
  )
}

export function Dated({ rows }: { rows: readonly (readonly [string, string])[] }) {
  return (
    <ul className="space-y-2.5">
      {rows.map(([when, what]) => (
        <li key={when + what} className="grid gap-0.5 text-[15.5px] leading-7 sm:grid-cols-[10.5rem_1fr] sm:gap-6">
          <span className="num text-ink-3">{when}</span>
          <span className="text-ink-2">{what}</span>
        </li>
      ))}
    </ul>
  )
}
