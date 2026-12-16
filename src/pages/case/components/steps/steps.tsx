import type { FlowStep } from '../../data'
import { cn } from '@/shared'

/** 진행 순서 — 세로 타임라인 */
export function Steps({ steps }: { steps: FlowStep[] }) {
  return (
    <ol className="relative space-y-6 border-l border-line pl-6">
      {steps.map((s, i) => (
        <li key={s.title} className="relative">
          <span
            aria-hidden
            className={cn(
              'absolute top-1.5 -left-[29px] size-2.5 rounded-full ring-4 ring-bg',
              s.tone === 'brand' ? 'bg-brand' : s.tone === 'warn' ? 'bg-warn' : 'bg-line-strong',
            )}
          />
          <p className="text-[16px] font-semibold">
            <span className="num mr-2 font-mono text-xs text-subtle">{String(i + 1).padStart(2, '0')}</span>
            {s.title}
          </p>
          <p className="mt-1 text-[14.5px] leading-relaxed text-muted">{s.detail}</p>
        </li>
      ))}
    </ol>
  )
}
