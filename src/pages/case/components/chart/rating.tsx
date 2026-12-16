import type { RatingSeries } from '../../data'
import { cn } from '@/shared'

/** good / needs-improvement / poor 100% 누적 막대 */
export function Rating({ chart }: { chart: RatingSeries }) {
  return (
    <figure className="space-y-4">
      <figcaption className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-semibold">{chart.title}</span>
        <span className="flex gap-3 text-xs text-muted">
          <Legend className="bg-after" label="good" />
          <Legend className="bg-warn" label="개선 필요" />
          <Legend className="bg-bad" label="poor" />
        </span>
      </figcaption>
      <div className="space-y-4">
        {chart.rows.map((r) => (
          <div key={r.label} className="space-y-1.5">
            <div className="flex items-baseline justify-between text-[13px]">
              <span className="font-medium">{r.label}</span>
              <span className="num text-muted">
                good <b className="text-fg">{r.good}%</b> · poor <b className={r.poor === 0 ? 'text-brand' : 'text-bad'}>{r.poor}%</b>
              </span>
            </div>
            <div className="flex h-4 overflow-hidden rounded-md" role="img" aria-label={`${r.label}: good ${r.good}%, 개선 필요 ${r.ni}%, poor ${r.poor}%`}>
              <div className="bg-after" style={{ width: `${r.good}%` }} />
              <div className="bg-warn/80" style={{ width: `${r.ni}%` }} />
              <div className="bg-bad/85" style={{ width: `${r.poor}%` }} />
            </div>
            {r.sample && <p className="text-xs text-subtle">{r.sample}</p>}
          </div>
        ))}
      </div>
    </figure>
  )
}

function Legend({ className, label }: { className: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <i className={cn('size-2 rounded-sm', className)} />
      {label}
    </span>
  )
}
