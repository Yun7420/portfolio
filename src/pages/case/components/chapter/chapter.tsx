import type { ReactNode } from 'react'

/** 글의 한 장 — 왼쪽 여백에 장 이름, 본문은 읽기 좋은 폭 */
export function Chapter({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-line pt-10 md:grid-cols-[9rem_1fr] md:gap-10">
      <p className="font-mono text-xs tracking-[0.12em] text-brand uppercase md:pt-2">{label}</p>
      <div className="min-w-0">
        <h2 className="text-[22px] font-bold tracking-tight sm:text-2xl">{title}</h2>
        <div className="mt-5">{children}</div>
      </div>
    </section>
  )
}
