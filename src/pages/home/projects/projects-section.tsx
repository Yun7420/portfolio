import { ArrowUpRight } from 'lucide-react'
import { hrefCase } from '@/shared'
import { SectionTitle } from '../components'
import { projects, type Project } from '../experience/data'
import { caseList } from '../work/data'

/** 프로젝트 — 카드 격자. 이력서 경력기술서와 같은 내용·같은 순서 */
export function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-20 border-t border-line py-20">
      <SectionTitle id="projects-title" title="프로젝트" aside={`${projects.length}개`}>
        회사 업무 7개와 사이드 프로젝트 2개. 카드의 「주요 성과」를 열면 이력서 항목 그대로 보입니다.
      </SectionTitle>

      <ul className="mt-10 grid gap-5 sm:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard key={p.id} p={p} />
        ))}
      </ul>
    </section>
  )
}

function ProjectCard({ p }: { p: Project }) {
  const cases = (p.caseIds ?? []).map((id) => caseList.find((c) => c.id === id)).filter((c): c is NonNullable<typeof c> => Boolean(c))
  const bulletCount = p.highlights.reduce((n, h) => n + h.bullets.length, 0)

  return (
    <li className="flex min-w-0 flex-col rounded-xl border border-line bg-surface p-6 shadow-card">
      <p className="text-[14px] text-subtle">
        {p.kind === 'side' ? '사이드 프로젝트' : '회사'} · <span className="num">{p.period}</span>
      </p>
      <h3 className="mt-2 text-xl font-bold tracking-tight">{p.name}</h3>
      {p.alias && <p className="mt-0.5 text-[15px] text-muted">{p.alias}</p>}
      <p className="mt-3 text-[15px] leading-relaxed text-muted">{p.service}</p>
      {p.role && (
        <p className="mt-3 text-[15px] leading-relaxed">
          <span className="text-subtle">역할 </span>
          {p.role}
        </p>
      )}

      <div className="mt-4 flex flex-wrap gap-1.5">
        {p.stack.map((s) => (
          <span key={s} className="rounded-md border border-line bg-bg px-2 py-0.5 text-[13px] text-muted">
            {s}
          </span>
        ))}
      </div>

      <details className="group mt-5 border-t border-line pt-4">
        <summary className="flex cursor-pointer list-none items-center justify-between text-[15px] font-semibold [&::-webkit-details-marker]:hidden">
          <span>
            주요 성과 {p.highlights.length}개 · {bulletCount}줄
          </span>
          <span className="text-[14px] font-normal text-subtle group-hover:text-brand">
            <span className="group-open:hidden">펼치기 +</span>
            <span className="hidden group-open:inline">접기 −</span>
          </span>
        </summary>
        <div className="mt-4 space-y-5">
          {p.highlights.map((h) => (
            <div key={h.title}>
              <p className="font-semibold">{h.title}</p>
              <ul className="mt-2 space-y-1.5 text-[15px] leading-relaxed text-muted">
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
      </details>

      {(cases.length > 0 || p.links?.length) && (
        <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-5 text-[14px]">
          {cases.map((c) => (
            <a key={c.id} href={hrefCase(c.id)} className="inline-flex items-center gap-1 font-semibold text-brand hover:underline">
              사례 · {c.title} <ArrowUpRight size={13} />
            </a>
          ))}
          {p.links?.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-muted hover:text-fg">
              {l.label} <ArrowUpRight size={13} />
            </a>
          ))}
        </div>
      )}
    </li>
  )
}
