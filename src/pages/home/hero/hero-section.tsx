import { linkCls } from '../components'
import { intro } from './data'

/** 첫 화면 — 이름, 한 줄 소개, 요약, 링크. 그게 전부 */
export function HeroSection() {
  return (
    <section className="pt-12 pb-16 sm:pt-20">
      <h1 className="text-[32px] font-bold tracking-tight sm:text-[40px]">한상윤</h1>
      <p className="mt-2 text-[16px] text-muted">{intro.meta.join(' · ')}</p>
      <p className="mt-6 max-w-[62ch] text-[16px] leading-[1.85]">{intro.summary}</p>
      <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
        <li>
          <a href={`mailto:${intro.email}`} className={linkCls}>
            {intro.email}
          </a>
        </li>
        <li>
          <a href={intro.github} target="_blank" rel="noreferrer" className={linkCls}>
            GitHub
          </a>
        </li>
        <li>
          <a href={intro.blog} target="_blank" rel="noreferrer" className={linkCls}>
            기술 블로그
          </a>
        </li>
      </ul>
    </section>
  )
}
