import { ArrowUpRight } from 'lucide-react'
import { hrefCase } from '@/shared'
import { SectionTitle } from '../components'
import { caseList } from '../work/data'
import { credentials, education, jobs, projects, skillGroups, training, type Entry, type Project } from './data'

/** 경험 — 프로젝트(이력서 경력기술서 순서) · 경력 · 기술 · 학력 */
export function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="scroll-mt-20 border-t border-line py-20">
      <SectionTitle id="experience-title" title="경험" aside={`프로젝트 ${projects.length}개`}>
        이력서 경력기술서와 같은 내용, 같은 순서입니다. 깊게 정리한 것은 위의 사례로 이어집니다.
      </SectionTitle>

      <h3 className="mt-14 text-[13px] font-semibold tracking-wide text-subtle uppercase">프로젝트</h3>
      <ol className="mt-4 border-t border-line">
        {projects.map((p) => (
          <ProjectRow key={p.id} p={p} />
        ))}
      </ol>

      <h3 className="mt-20 text-[13px] font-semibold tracking-wide text-subtle uppercase">경력</h3>
      <ol className="mt-4 border-t border-line">
        {jobs.map((j) => (
          <li key={j.company} className="grid gap-x-8 gap-y-3 border-b border-line py-8 sm:grid-cols-[12rem_1fr]">
            <div>
              <p className="font-semibold">{j.company}</p>
              <p className="mt-1 text-sm text-muted">
                {j.team} · {j.title}
              </p>
              <p className="num mt-1 text-[13px] text-subtle">{j.period}</p>
            </div>
            <div className="min-w-0">
              {j.summary && <p className="text-[15px] leading-relaxed text-muted">{j.summary}</p>}
              {j.groups.map((g, gi) => (
                <div key={gi} className={j.summary || gi > 0 ? 'mt-5' : undefined}>
                  {g.title && <p className="text-sm font-semibold">{g.title}</p>}
                  <ul className="mt-2 space-y-1.5 text-[15px] leading-relaxed text-muted">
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

      <h3 className="mt-20 text-[13px] font-semibold tracking-wide text-subtle uppercase">기술</h3>
      <dl className="mt-4 grid gap-x-8 gap-y-6 border-t border-line pt-8 sm:grid-cols-2">
        {skillGroups.map((g) => (
          <div key={g.category} className="min-w-0">
            <dt className="text-sm font-semibold">
              {g.category} <span className="font-normal text-subtle">· {g.caption}</span>
            </dt>
            <dd className="mt-2 flex flex-wrap gap-1.5">
              {g.items.map((s) => (
                <span key={s} className="rounded-md border border-line bg-surface px-2 py-0.5 text-[13px] text-muted">
                  {s}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>

      <h3 className="mt-20 text-[13px] font-semibold tracking-wide text-subtle uppercase">학력 · 교육 · 자격</h3>
      <div className="mt-4 grid gap-x-8 gap-y-8 border-t border-line pt-8 sm:grid-cols-3">
        <EntryList title="학력" entries={education} />
        <EntryList title="교육" entries={training} />
        <EntryList title="자격 · 수상" entries={credentials} />
      </div>
    </section>
  )
}

/** 프로젝트 한 줄 — 접혀 있고, 누르면 이력서 항목 그대로 펼쳐진다 */
function ProjectRow({ p }: { p: Project }) {
  return (
    <li className="border-b border-line">
      <details className="group">
        <summary className="grid cursor-pointer list-none gap-x-8 gap-y-2 py-7 sm:grid-cols-[1fr_auto] [&::-webkit-details-marker]:hidden">
          <div className="min-w-0">
            <p className="text-[13px] text-subtle">
              {p.kind === 'side' ? '사이드 프로젝트' : '회사'} · {p.period}
            </p>
            <h4 className="mt-1.5 text-lg font-bold tracking-tight transition-colors group-hover:text-brand sm:text-xl">
              {p.name}
              {p.alias && <span className="ml-2 text-base font-normal text-muted">{p.alias}</span>}
            </h4>
            <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">{p.service}</p>
          </div>
          <span className="text-sm text-subtle transition-colors group-hover:text-brand sm:self-start sm:pt-6">
            <span className="group-open:hidden">자세히 +</span>
            <span className="hidden group-open:inline">접기 −</span>
          </span>
        </summary>

        <div className="pb-9 sm:pl-0">
          {p.role && (
            <p className="text-[15px] leading-relaxed">
              <span className="text-subtle">역할 </span>
              {p.role}
            </p>
          )}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {p.stack.map((s) => (
              <span key={s} className="rounded-md border border-line bg-surface px-2 py-0.5 text-[13px] text-muted">
                {s}
              </span>
            ))}
          </div>

          <div className="mt-7 space-y-7">
            {p.highlights.map((h) => (
              <div key={h.title}>
                <p className="font-semibold">{h.title}</p>
                <ul className="mt-2.5 space-y-1.5 text-[15px] leading-relaxed text-muted">
                  {h.bullets.map((b) => (
                    <li key={b} className="flex gap-2.5">
                      <span aria-hidden className="mt-[0.72em] size-1 shrink-0 rounded-full bg-subtle" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {(p.caseIds?.length || p.links?.length) && (
            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {p.caseIds?.map((id) => (
                <a key={id} href={hrefCase(id)} className="inline-flex items-center gap-1 font-semibold text-brand hover:underline">
                  사례 · {caseList.find((c) => c.id === id)?.title ?? id} <ArrowUpRight size={13} />
                </a>
              ))}
              {p.links?.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-muted hover:text-fg">
                  {l.label} <ArrowUpRight size={13} />
                </a>
              ))}
            </div>
          )}
        </div>
      </details>
    </li>
  )
}

function EntryList({ title, entries }: { title: string; entries: Entry[] }) {
  return (
    <div className="min-w-0">
      <p className="text-sm font-semibold">{title}</p>
      <ul className="mt-3 space-y-4">
        {entries.map((e) => (
          <li key={e.title + e.period}>
            <p className="text-[15px]">{e.title}</p>
            <p className="mt-0.5 text-[13px] text-muted">{e.org}</p>
            <p className="num mt-0.5 text-[13px] text-subtle">
              {e.period}
              {e.note && ` · ${e.note}`}
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}
