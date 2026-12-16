import { Section } from '../components'
import { aboutEntries } from './data'

/** 일하는 방식 — 자기소개서 네 꼭지, 소제목과 본문 전문 */
export function AboutSection() {
  return (
    <Section id="about" title="일하는 방식">
      <div className="max-w-[66ch] space-y-10">
        {aboutEntries.map((e) => (
          <article key={e.key}>
            <h3 className="text-[17px] leading-snug font-semibold break-keep">{e.title}</h3>
            <div className="mt-3 space-y-3 text-[15.5px] leading-[1.85] text-muted">
              {e.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
