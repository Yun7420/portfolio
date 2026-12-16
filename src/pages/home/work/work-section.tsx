import { ArrowRight } from 'lucide-react'
import { hrefCase } from '@/shared'
import { Section } from '../components'
import { caseList } from './data'

/** 대표 사례 — 카드 격자. 카드 위쪽은 대표 숫자, 아래는 제목·한 문장 */
export function WorkSection() {
  return (
    <Section id="work" eyebrow="Work" title="대표 사례" description="결과보다 「왜 그렇게 했는지」를 적었습니다. 고르지 않은 선택지와 한계, 측정 조건까지 함께요." aside={`${caseList.length}편`} band>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {caseList.map((c, i) => (
          <li key={c.id} className="min-w-0">
            <a href={hrefCase(c.id)} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-bg shadow-card transition-all hover:-translate-y-0.5 hover:border-brand/40">
              <div className="relative flex h-40 flex-col justify-between bg-gradient-to-br from-brand-soft to-bg p-6">
                <span className="num font-mono text-[13px] text-subtle">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <p className="num text-[34px] leading-none font-bold tracking-tight text-brand">{c.headline.value}</p>
                  <p className="mt-1.5 text-[13px] text-muted">{c.headline.label}</p>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-[13px] text-subtle">
                  {c.project} · <span className="num">{c.period}</span>
                </p>
                <h3 className="mt-2 text-[19px] leading-snug font-bold tracking-tight break-keep transition-colors group-hover:text-brand">{c.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{c.oneLine}</p>
                <p className="mt-auto inline-flex items-center gap-1 pt-5 text-[14px] font-semibold text-brand">
                  자세히 보기 <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                </p>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
