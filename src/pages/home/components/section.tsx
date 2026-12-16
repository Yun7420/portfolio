import type { ReactNode } from 'react'
import { cn } from '@/shared'

type Props = {
  id: string
  /** 작은 영문 라벨 (WORK, PROJECTS …) */
  eyebrow: string
  title: string
  description?: ReactNode
  aside?: string
  /** 연회색 띠로 구분할 섹션 */
  band?: boolean
  children: ReactNode
}

/** 섹션 틀 — 가로 전체 띠 + 안쪽 컨테이너 + 머리말. 모든 섹션이 같은 리듬을 갖게 한다 */
export function Section({ id, eyebrow, title, description, aside, band, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn('scroll-mt-16', band && 'bg-surface')}>
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold tracking-[0.12em] text-brand uppercase">{eyebrow}</p>
            <h2 id={`${id}-title`} className="mt-2 text-[30px] leading-tight font-bold tracking-[-0.02em] sm:text-[36px]">
              {title}
            </h2>
            {description && <p className="mt-4 text-[16px] leading-relaxed text-muted sm:text-[17px]">{description}</p>}
          </div>
          {aside && <p className="num text-[14px] text-subtle">{aside}</p>}
        </div>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  )
}

/** 작은 칩 — 스택 · 태그 */
export function Chip({ children, tone = 'default' }: { children: ReactNode; tone?: 'default' | 'brand' }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-[13px] whitespace-nowrap',
        tone === 'brand' ? 'border-brand/20 bg-brand-soft text-brand' : 'border-line bg-bg text-muted',
      )}
    >
      {children}
    </span>
  )
}

/** 글머리 목록 — 점 대신 작은 원 */
export function Bullets({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn('space-y-2 text-[15.5px] leading-[1.75] text-muted', className)}>
      {items.map((it) => (
        <li key={it} className="flex gap-2.5">
          <span aria-hidden className="mt-[0.75em] size-1.5 shrink-0 rounded-full bg-brand/60" />
          <span className="min-w-0">{it}</span>
        </li>
      ))}
    </ul>
  )
}
