import { ArrowRight } from 'lucide-react'
import type { CaseStudy } from '../../data'
import { hrefCase } from '@/shared'

export function NextCase({ next }: { next: CaseStudy }) {
  return (
    <a href={hrefCase(next.id)} className="group mt-24 block border-t border-line pt-10">
      <p className="text-sm text-subtle">다음 사례</p>
      <p className="mt-3 flex items-center gap-3 text-2xl font-bold tracking-tight transition-colors group-hover:text-brand sm:text-[32px]">
        {next.title}
        <ArrowRight size={24} className="transition-transform group-hover:translate-x-1" />
      </p>
      <p className="mt-2 text-[16px] text-muted">{next.oneLine}</p>
    </a>
  )
}
