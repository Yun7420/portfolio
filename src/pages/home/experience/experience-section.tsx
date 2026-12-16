import { SectionTitle } from '../components'
import { credentials, education, jobs, skillGroups, training, type Entry } from './data'

/** 경력 — 기술 · 재직 이력 · 학력 */
export function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="scroll-mt-20 border-t border-line py-20">
      <SectionTitle id="experience-title" title="경력" aside="3년 9개월">
        기술은 위 프로젝트의 스택 표기와 같은 이름입니다.
      </SectionTitle>

      <h3 className="mt-12 text-[14px] font-semibold tracking-wide text-subtle uppercase">기술</h3>
      <dl className="mt-4 grid gap-x-8 gap-y-6 rounded-xl border border-line bg-surface p-6 sm:grid-cols-2">
        {skillGroups.map((g) => (
          <div key={g.category} className="min-w-0">
            <dt className="text-[15px] font-semibold">
              {g.category} <span className="font-normal text-subtle">· {g.caption}</span>
            </dt>
            <dd className="mt-2 flex flex-wrap gap-1.5">
              {g.items.map((s) => (
                <span key={s} className="rounded-md border border-line bg-bg px-2 py-0.5 text-[13px] text-muted">
                  {s}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>

      <h3 className="mt-16 text-[14px] font-semibold tracking-wide text-subtle uppercase">재직</h3>
      <ol className="mt-4 border-t border-line">
        {jobs.map((j) => (
          <li key={j.company} className="grid gap-x-8 gap-y-3 border-b border-line py-8 sm:grid-cols-[13rem_1fr]">
            <div>
              <p className="text-[17px] font-semibold">{j.company}</p>
              <p className="mt-1 text-[15px] text-muted">
                {j.team} · {j.title}
              </p>
              <p className="num mt-1 text-[14px] text-subtle">{j.period}</p>
            </div>
            <div className="min-w-0">
              {j.summary && <p className="text-[16px] leading-relaxed text-muted">{j.summary}</p>}
              {j.groups.map((g, gi) => (
                <div key={gi} className={j.summary || gi > 0 ? 'mt-5' : undefined}>
                  {g.title && <p className="text-[15px] font-semibold">{g.title}</p>}
                  <ul className="mt-2 space-y-1.5 text-[16px] leading-relaxed text-muted">
                    {g.items.map((it) => (
                      <li key={it} className="flex gap-2.5">
                        <span aria-hidden className="mt-[0.72em] size-1 shrink-0 rounded-full bg-subtle" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ol>

      <h3 className="mt-16 text-[14px] font-semibold tracking-wide text-subtle uppercase">학력 · 교육 · 자격</h3>
      <div className="mt-4 grid gap-x-8 gap-y-8 border-t border-line pt-8 sm:grid-cols-3">
        <EntryList title="학력" entries={education} />
        <EntryList title="교육" entries={training} />
        <EntryList title="자격 · 수상" entries={credentials} />
      </div>
    </section>
  )
}

function EntryList({ title, entries }: { title: string; entries: Entry[] }) {
  return (
    <div className="min-w-0">
      <p className="text-[15px] font-semibold">{title}</p>
      <ul className="mt-3 space-y-4">
        {entries.map((e) => (
          <li key={e.title + e.period}>
            <p className="text-[16px]">{e.title}</p>
            <p className="mt-0.5 text-[14px] text-muted">{e.org}</p>
            <p className="num mt-0.5 text-[14px] text-subtle">
              {e.period}
              {e.note && ` · ${e.note}`}
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}
