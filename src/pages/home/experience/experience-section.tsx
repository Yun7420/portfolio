import { Bullets, Row, Section } from '../components'
import { credentials, education, jobs, skillGroups, training, type Entry } from './data'

/** 경력 — 재직, 기술, 학력 · 교육 · 자격. 이력서와 같은 내용 */
export function ExperienceSection() {
  return (
    <Section id="experience" title="경력">
      <ul className="space-y-10">
        {jobs.map((j) => (
          <li key={j.company}>
            <Row when={j.period}>
              <h3 className="text-[17px] leading-6 font-semibold break-keep">{j.company}</h3>
              <p className="mt-0.5 text-[14px] text-subtle">
                {j.team} · {j.title}
              </p>
              {j.summary && <p className="mt-2 text-[15px] leading-[1.75] text-muted">{j.summary}</p>}
              {j.services && (
                <p className="mt-1.5 text-[15px] leading-[1.75] text-muted">
                  <span className="text-fg">맡은 서비스</span> {j.services.join(' · ')}
                </p>
              )}
              {j.groups && (
                <div className="mt-3 space-y-4">
                  {j.groups.map((g, i) => (
                    <div key={g.title ?? i}>
                      {g.title && <p className="text-[15px] font-medium">{g.title}</p>}
                      <Bullets items={g.items} className={g.title ? 'mt-1.5' : undefined} />
                    </div>
                  ))}
                </div>
              )}
            </Row>
          </li>
        ))}
      </ul>

      <h3 className="mt-14 text-[17px] font-semibold">기술</h3>
      <dl className="mt-4 space-y-2.5">
        {skillGroups.map((g) => (
          <div key={g.category} className="grid gap-0.5 sm:grid-cols-[9rem_1fr] sm:gap-8">
            <dt className="text-[14px] leading-6 text-subtle">{g.caption}</dt>
            <dd className="text-[15px] leading-6 text-muted">{g.items.join(', ')}</dd>
          </div>
        ))}
      </dl>

      <EntryList title="학력" entries={education} />
      <EntryList title="교육" entries={training} />
      <EntryList title="자격 · 수상" entries={credentials} />
    </Section>
  )
}

function EntryList({ title, entries }: { title: string; entries: Entry[] }) {
  return (
    <>
      <h3 className="mt-14 text-[17px] font-semibold">{title}</h3>
      <ul className="mt-4 space-y-3">
        {entries.map((e) => (
          <li key={e.title + e.period}>
            <Row when={e.period}>
              <p className="text-[15px] leading-6">
                {e.title} <span className="text-subtle">· {e.org}</span>
              </p>
              {e.note && <p className="text-[14px] leading-6 text-subtle">{e.note}</p>}
            </Row>
          </li>
        ))}
      </ul>
    </>
  )
}
