import type { ReactNode } from 'react'

/** 섹션 머리 — 제목 · 오른쪽 작은 글자 · 한 문장 (사례 섹션과 같은 모양) */
export function SectionTitle({ id, title, aside, children }: { id: string; title: string; aside?: string; children?: ReactNode }) {
  return (
    <>
      <div className="flex items-baseline justify-between gap-4">
        <h2 id={id} className="text-2xl font-bold tracking-tight sm:text-3xl">
          {title}
        </h2>
        {aside && <span className="num text-sm text-subtle">{aside}</span>}
      </div>
      {children && <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-muted">{children}</p>}
    </>
  )
}
