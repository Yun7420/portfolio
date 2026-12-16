import { credentials, education, jobs, skills, training } from '../data/career'
import { Dated, Section } from '../ui'

export function Experience() {
  return (
    <Section id="experience" title="경력">
      <div className="space-y-8">
        {jobs.map((j) => (
          <div key={j.company} className="grid gap-1 sm:grid-cols-[10.5rem_1fr] sm:gap-6">
            <span className="num text-[15.5px] leading-7 text-ink-3">{j.period}</span>
            <div>
              <p className="text-[17px] leading-7 font-semibold">{j.company}</p>
              <p className="text-[14.5px] text-ink-3">{j.team}</p>
              <p className="mt-2 text-[15.5px] leading-[1.75] text-ink-2">{j.text}</p>
            </div>
          </div>
        ))}
      </div>

      <h3 className="mt-16 text-[17px] font-semibold">기술</h3>
      <dl className="mt-5 space-y-2.5">
        {skills.map(([k, v]) => (
          <div key={k} className="grid gap-0.5 text-[15.5px] leading-7 sm:grid-cols-[10.5rem_1fr] sm:gap-6">
            <dt className="text-ink-3">{k}</dt>
            <dd className="text-ink-2">{v}</dd>
          </div>
        ))}
      </dl>

      <h3 className="mt-16 text-[17px] font-semibold">학력</h3>
      <div className="mt-5"><Dated rows={education} /></div>
      <h3 className="mt-12 text-[17px] font-semibold">교육</h3>
      <div className="mt-5"><Dated rows={training} /></div>
      <h3 className="mt-12 text-[17px] font-semibold">자격 · 수상</h3>
      <div className="mt-5"><Dated rows={credentials} /></div>
    </Section>
  )
}
