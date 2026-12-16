import type { ReactNode } from 'react'
import { cn } from '@/shared'

/** 홈의 한 섹션 — 제목 하나, 위에 얇은 선. 장식 없음 */
export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 border-t border-line pt-10">
      <h2 id={`${id}-title`} className="text-[20px] font-semibold tracking-tight">
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  )
}

/** 왼쪽 기간 · 오른쪽 내용 한 줄. 좁은 화면에서는 위아래로 */
export function Row({ when, children, className }: { when: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={cn('grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-8', className)}>
      <div className="num text-[14px] leading-6 text-subtle">{when}</div>
      <div className="min-w-0">{children}</div>
    </div>
  )
}

export function Bullets({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn('list-disc space-y-1.5 pl-5 text-[15px] leading-[1.75] text-muted marker:text-subtle', className)}>
      {items.map((it) => (
        <li key={it} className="pl-0.5">
          {it}
        </li>
      ))}
    </ul>
  )
}

export const linkCls = 'underline decoration-line-strong underline-offset-4 hover:decoration-brand hover:text-brand'
