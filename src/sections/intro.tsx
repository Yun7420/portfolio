import { profile } from '../data/profile'

/** 오른쪽 본문의 첫 화면 — 한 문장과 숫자 3개. 읽히기보다 보이게 */
export function Intro() {
  return (
    <section className="pt-10 pb-16 lg:pt-24 lg:pb-20">
      <p className="max-w-[34rem] break-keep text-[24px] leading-[1.5] font-semibold tracking-[-0.015em] sm:text-[28px]">{profile.lead}</p>
      <ul className="num mt-12 grid grid-cols-1 gap-y-6 border-t border-rule pt-8 sm:grid-cols-3 sm:gap-x-8">
        {profile.highlights.map((h) => (
          <li key={h.caseId}>
            <a href={`#/case/${h.caseId}`} className="group block">
              <p className="text-[30px] font-semibold tracking-[-0.02em] group-hover:text-accent">{h.value}</p>
              <p className="mt-1 text-[14.5px] text-ink-2">{h.label}</p>
              <p className="text-[13px] text-ink-3">{h.note}</p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
