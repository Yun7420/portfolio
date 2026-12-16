import type { Option } from '../../data'
import { cn } from '@/shared'

/** 선택지 — 고른 것만 녹색 줄, 고르지 않은 것도 이유와 함께 남긴다 */
export function Options({ options }: { options: Option[] }) {
  return (
    <ul className="space-y-6">
      {options.map((o) => (
        <li key={o.name} className={cn('border-l-2 pl-5', o.chosen ? 'border-brand' : 'border-line')}>
          <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className={cn('text-[16px] font-semibold', !o.chosen && 'text-muted')}>{o.name}</span>
            {o.chosen && <span className="text-xs font-semibold text-brand">선택</span>}
          </p>
          <p className="mt-1 text-[14px] text-subtle">{o.summary}</p>
          <p className="mt-2 text-[14.5px] leading-relaxed text-muted">
            {o.pros.join(' · ')}
            {o.cons.length > 0 && (
              <>
                <span className="text-subtle"> — 대신 </span>
                {o.cons.join(' · ')}
              </>
            )}
          </p>
        </li>
      ))}
    </ul>
  )
}
