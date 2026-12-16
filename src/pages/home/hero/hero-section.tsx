import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { hrefSection } from '@/shared'
import { ProofList } from './components'
import { intro } from './data'

/** 첫 화면 — 이름 · 직무 · 한 문장 · 대표 숫자 셋 */
export function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="relative">
      <div aria-hidden className="pointer-events-none absolute -top-40 -left-40 size-[36rem] rounded-full bg-brand/15 blur-[120px]" />
      <div className="relative pt-16 pb-20 sm:pt-24 sm:pb-28">
        <p className="text-[15px] font-medium text-brand">{intro.meta[0]}</p>

        <h1 id="hero-title" className="mt-3 text-[44px] leading-none font-bold tracking-[-0.03em] sm:text-[64px]">
          한상윤
        </h1>

        <p className="mt-6 max-w-2xl text-[22px] leading-[1.4] font-semibold tracking-[-0.02em] sm:text-[30px]">
          측정으로 원인을 찾고, <span className="text-brand">실사용자 데이터로 다시 확인합니다.</span>
        </p>

        <p className="mt-6 max-w-2xl text-[16px] leading-[1.85] text-muted sm:text-[17px]">{intro.summary}</p>
        <p className="mt-3 text-[14px] text-subtle">{intro.meta.slice(1).join(' · ')}</p>

        <ProofList />

        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px]">
          <a href={hrefSection('work')} className="inline-flex items-center gap-2 rounded-md bg-brand-solid px-4 py-2 font-semibold text-brand-fg transition-opacity hover:opacity-90">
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
