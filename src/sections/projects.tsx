import { findCase } from '../data/cases'
import { findNote } from '../data/notes'
import { projects } from '../data/projects'
import { Dash, Section } from '../ui'

export function Projects() {
  return (
    <Section id="projects" title="프로젝트">
      <div className="space-y-14">
        {projects.map((p) => (
          <article key={p.name + p.period}>
            <header className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="text-[18px] font-semibold tracking-[-0.01em]">
                {p.name}
                {p.side && <span className="ml-2 text-[13px] font-normal text-ink-3">개인 프로젝트</span>}
              </h3>
              <span className="num text-[14px] text-ink-3">{p.period}</span>
            </header>
            {p.sub && <p className="mt-0.5 text-[15px] text-ink-3">{p.sub}</p>}
            {(p.service || p.role) && (
              <div className="mt-4 space-y-1 text-[15.5px] leading-[1.75] text-ink-2">
                {p.service && <p>{p.service}</p>}
                {p.role && (
                  <p>
                    <span className="text-ink">역할</span> {p.role}
                  </p>
                )}
              </div>
            )}
            <div className="mt-5">
              <Dash items={p.points} />
            </div>
            <p className="mt-5 font-mono text-[12.5px] leading-6 text-ink-3">{p.stack}</p>
            {(p.cases || p.links) && (
              <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[14.5px]">
                {p.cases?.map((id) => {
                  const c = findCase(id)
                  return c ? (
                    <a key={id} className="link" href={`#/case/${id}`}>
                      사례 · {c.title}
                    </a>
                  ) : null
                })}
                {p.links?.map((l) => (
                  <a key={l.href} className="link" href={l.href} target="_blank" rel="noreferrer">
                    {l.label}
                  </a>
                ))}
              </p>
            )}
            {p.notes && (
              <p className="mt-2 text-[14.5px] leading-[1.9] text-ink-3">
                코드 노트 ·{' '}
                {p.notes.map((id, k) => {
                  const n = findNote(id)
                  return n ? (
                    <span key={id}>
                      {k > 0 && <span> · </span>}
                      <a className="link" href={`#/code/${id}`}>{n.title}</a>
                    </span>
                  ) : null
                })}
              </p>
            )}
          </article>
        ))}
      </div>
    </Section>
  )
}
