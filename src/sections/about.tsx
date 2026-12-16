import { about } from '../data/about'
import { profile } from '../data/profile'
import { Section } from '../ui'

export function About() {
  return (
    <Section id="about" title="일하는 방식">
      <p className="mb-12 text-[16px] leading-[1.9] text-ink-2">{profile.intro[2]}</p>
      <div className="space-y-12">
        {about.map((a) => (
          <article key={a.title}>
            <h3 className="text-[18px] font-semibold tracking-[-0.01em]">{a.title}</h3>
            <div className="mt-4 space-y-4 text-[16px] leading-[1.9] text-ink-2">
              {a.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
