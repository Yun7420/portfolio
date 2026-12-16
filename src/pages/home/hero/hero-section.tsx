import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { hrefSection } from '@/shared'
import { ProofList } from './components'
import { intro } from './data'

export function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="relative">
      <div aria-hidden className="pointer-events-none absolute -top-40 -left-40 size-[36rem] rounded-full bg-brand/15 blur-[120px]" />
      <div className="relative pt-16 pb-20 sm:pt-24 sm:pb-28">
        <p className="text-sm text-muted">{intro.meta.join(' · ')}</p>

        <h1 id="hero-title" className="mt-6 text-[34px] leading-[1.25] font-bold tracking-[-0.03em] sm:text-[56px] sm:leading-[1.15]">
          측정으로 원인을 찾고,
          <br />
          실사용자 데이터로
          <br />
          <span className="text-brand">다시 확인합니다.</span>
        </h1>

        <p className="mt-8 max-w-2xl text-[16px] leading-[1.85] text-muted sm:text-[17px]">{intro.summary}</p>

        <ProofList />

        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
          <a href={hrefSection('work')} className="inline-flex items-center gap-2 font-semibold text-brand hover:underline">
            사례 읽기 <ArrowDown size={15} />
          </a>
          <a href={`mailto:${intro.email}`} className="text-muted hover:text-fg">
            {intro.email}
          </a>
          <a href={intro.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-muted hover:text-fg">
            GitHub <ArrowUpRight size={13} />
          </a>
          <a href={intro.blog} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-muted hover:text-fg">
            기술 블로그 <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </section>
  )
}
