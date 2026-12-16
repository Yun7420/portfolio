import { ArrowUpRight } from 'lucide-react'
import { hrefCase } from '@/shared'
import type { CaseSummary } from '../../data'

/** 목차의 한 줄 — 번호 · 제목 · 한 문장 · 오른쪽에 숫자 하나 */
export function WorkRow({ c, index }: { c: CaseSummary; index: number }) {
  return (
    <li className="border-b border-line">
      <a href={hrefCase(c.id)} className="group grid gap-x-8 gap-y-3 py-8 sm:grid-cols-[3rem_1fr_auto] sm:py-10">
        <span className="num font-mono text-sm text-subtle">{String(index + 1).padStart(2, '0')}</span>
        <div className="min-w-0">
          <p className="text-[14px] text-subtle">
            {c.project} · {c.period}
          </p>
          <h3 className="mt-2 flex items-center gap-2 text-xl font-bold tracking-tight transition-colors group-hover:text-brand sm:text-[26px]">
            {c.title}
            <ArrowUpRight size={20} className="shrink-0 text-subtle opacity-0 transition-all group-hover:translate-x-0.5 group-hover:text-brand group-hover:opacity-100" />
          </h3>
          <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-muted">{c.oneLine}</p>
        </div>
        <div className="sm:text-right">
          <p className="num text-2xl font-bold tracking-tight text-brand sm:text-[28px]">{c.headline.value}</p>
          <p className="mt-1 text-[14px] text-subtle">{c.headline.label}</p>
        </div>
      </a>
    </li>
  )
}
