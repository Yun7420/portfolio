import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { hrefCase } from '@/shared'
import { Bullets, Chip, Section } from '../components'
import { projects, type Project } from '../experience/data'
import { caseList } from '../work/data'

/** 프로젝트 — 이력서 경력기술서와 같은 내용·같은 순서. 카드마다 「주요 성과」를 펼치면 전문 */
export function ProjectsSection() {
  const company = projects.filter((p) => p.kind === 'company').length
  const side = projects.length - company
  return (
    <Section id="projects" eyebrow="Projects" title="프로젝트" description={`회사 업무 ${company}개와 사이드 프로젝트 ${side}개입니다. 「주요 성과」를 열면 이력서 항목이 그대로 보입니다.`} aside={`${projects.length}개`}>
      <ul className="grid gap-5 lg:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard key={p.id} p={p} />
        ))}
      </ul>
    </Section>
  )
}

function ProjectCard({ p }: { p: Project }) {
  const cases = (p.caseIds ?? []).map((id) => caseList.find((c) => c.id === id)).filter((c): c is NonNullable<typeof c> => Boolean(c))
  const bulletCount = p.highlights.reduce((n, h) => n + h.bullets.length, 0)

  return (
    <li className="flex min-w-0 flex-col rounded-2xl border border-line bg-surface shadow-card">
      <div className="p-6 sm:p-7">
        <div className="flex items-center gap-2">
          <Chip tone={p.kind === 'side' ? 'default' : 'brand'}>{p.kind === 'side' ? '사이드 프로젝트' : '회사'}</Chip>
          <span className="num text-[13px] text-subtle">{p.period}</span>
        </div>
        <h3 className="mt-4 text-[22px] leading-tight font-bold tracking-tight break-keep">{p.name}</h3>
        {p.alias && <p className="mt-1 text-[15px] text-muted">{p.alias}</p>}
        <p className="mt-4 text-[15.5px] leading-[1.75] text-muted">{p.service}</p>
        {p.role && (
          <p className="mt-3 rounded-lg bg-bg px-3.5 py-2.5 text-[14.5px] leading-relaxed">
            <span className="font-semibold text-brand">역할 </span>
            {p.role}
          </p>
        )}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <Chip key={s}>{s}</Chip>
          ))}
        </div>
      </div>

      <details className="group border-t border-line">
        <summary className="flex cursor-pointer list-none items-center justify-between px-6 py-4 text-[15px] font-semibold transition-colors hover:text-brand sm:px-7 [&::-webkit-details-marker]:hidden">
          <span>
            주요 성과 {p.highlights.length}개 <span className="font-normal text-subtle">· {bulletCount}줄</span>
          </span>
          <ChevronDown size={18} className="text-subtle transition-transform group-open:rotate-180" />
        </summary>
        <div className="space-y-6 px-6 pb-7 sm:px-7">
          {p.highlights.map((h) => (
            <div key={h.title}>
              <p className="text-[16px] font-semibold">{h.title}</p>
              <Bullets items={h.bullets} className="mt-2.5" />
            </div>
          ))}
        </div>
      </details>

      {(cases.length > 0 || p.links?.length) && (
        <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 border-t border-line px-6 py-4 text-[14px] sm:px-7">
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
