import type { BarSeries } from '../../data'
import { cn } from '@/shared'

/** 전·중간·후 막대. 색 규칙: 전 = 회색, 중간 = 연한 녹색, 후 = 녹색 */
export function Bars({ chart }: { chart: BarSeries }) {
  const max = Math.max(...chart.items.map((i) => i.value))
  const first = chart.items[0].value
  const last = chart.items[chart.items.length - 1].value
  // 비율(%) 지표는 상대 변화율이 아니라 %p 차이로 보여 준다 (76.7 → 83.1 은 +6.4%p)
  const isRatio = chart.unit === '%'
  const change = isRatio ? last - first : ((last - first) / first) * 100
  const changeText = `${change > 0 ? '+' : ''}${Number.isInteger(change) ? change : change.toFixed(1)}${isRatio ? '%p' : '%'}`
  return (
    <figure className="space-y-4">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="text-sm font-semibold">{chart.title}</span>
        <span className="num text-xs text-muted">
          {chart.lowerIsBetter ? '낮을수록 좋음' : '높을수록 좋음'} · <b className="text-brand">{changeText}</b>
        </span>
      </figcaption>
      <div className="space-y-3">
        {chart.items.map((item) => (
          <div key={item.label} className="grid grid-cols-[minmax(0,7.5rem)_1fr_auto] items-center gap-3 sm:grid-cols-[9.5rem_1fr_4.5rem]">
            <span className="truncate text-[13px] text-muted">{item.label}</span>
            <div className="h-3 overflow-hidden rounded-full bg-surface-2" role="img" aria-label={`${item.label} ${item.display ?? item.value + chart.unit}`}>
              <div
                className={cn('h-full rounded-full', item.stage === 'before' && 'bg-before', item.stage === 'mid' && 'bg-after/45', item.stage === 'after' && 'bg-after')}
                style={{ width: `${Math.max(2, (item.value / max) * 100)}%` }}
              />
            </div>
            <span className={cn('num text-right text-sm', item.stage === 'after' ? 'font-bold text-brand' : 'text-muted')}>{item.display ?? `${item.value}${chart.unit}`}</span>
          </div>
        ))}
      </div>
    </figure>
  )
}
