import { Section } from '../components'
import { aboutEntries } from './data'

/** 일하는 방식 — 자기소개서 네 꼭지를 카드 2열로. 본문은 전문 그대로 */
export function AboutSection() {
  return (
    <Section id="about" eyebrow="How I work" title="일하는 방식" description="실제로 있었던 일로 적었습니다. 모두 위 프로젝트 어딘가에서 나온 이야기예요." aside={`${aboutEntries.length}가지`}>
      <ol className="grid gap-5 lg:grid-cols-2">
        {aboutEntries.map((e, i) => (
          <li key={e.key} className="min-w-0 rounded-2xl border border-line bg-surface p-6 shadow-card sm:p-8">
            <span className="num inline-flex size-8 items-center justify-center rounded-lg bg-brand-soft font-mono text-[13px] font-semibold text-brand">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="mt-4 text-[20px] leading-snug font-bold tracking-tight">{e.title}</h3>
            <div className="mt-4 space-y-3.5 text-[15.5px] leading-[1.85] text-muted">
              {e.paragraphs.map((p, pi) => (
                <p key={pi}>{p}</p>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
