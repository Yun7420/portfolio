import { hrefCase } from '@/shared'
import { Bullets, linkCls, Row, Section } from '../components'
import { projects, type Project } from '../experience/data'
import { caseList } from '../work/data'

/** 프로젝트 — 이력서 경력기술서와 같은 내용·같은 순서. 「주요 성과」는 접어 두고 누르면 전문 */
export function ProjectsSection() {
  return (
    <Section id="projects" title="프로젝트">
      <ul className="space-y-10">
        {projects.map((p) => (
          <li key={p.id}>
            <ProjectItem p={p} />
          </li>
        ))}
      </ul>
    </Section>
  )
}

function ProjectItem({ p }: { p: Project }) {
  const cases = (p.caseIds ?? []).map((id) => caseList.find((c) => c.id === id)).filter((c): c is NonNullable<typeof c> => Boolean(c))

  return (
    <Row when={p.period}>
      <h3 className="text-[17px] leading-6 font-semibold break-keep">
        {p.name}
        {p.kind === 'side' && <span className="ml-2 text-[13px] font-normal text-subtle">사이드 프로젝트</span>}
      </h3>
      {p.alias && <p className="mt-0.5 text-[14px] text-subtle">{p.alias}</p>}
      <p className="mt-2 text-[15px] leading-[1.75] text-muted">{p.service}</p>
      {p.role && (
        <p className="mt-1.5 text-[15px] leading-[1.75] text-muted">
          <span className="text-fg">역할</span> {p.role}
        </p>
      )}
      <p className="mt-1.5 text-[14px] leading-[1.75] text-subtle">{p.stack.join(' · ')}</p>

      <details className="mt-3">
        <summary className="cursor-pointer text-[14px] text-muted hover:text-fg">주요 성과 {p.highlights.length}개</summary>
        <div className="mt-3 space-y-4">
          {p.highlights.map((h) => (
            <div key={h.title}>
              <p className="text-[15px] leading-[1.6] font-medium break-keep">{h.title}</p>
              <Bullets items={h.bullets} className="mt-1.5" />
            </div>
          ))}
        </div>
      </details>

      {(cases.length > 0 || p.links?.length) && (
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[14px]">
          {cases.map((c) => (
            <a key={c.id} href={hrefCase(c.id)} className={linkCls}>
              사례 · {c.title}
            </a>
          ))}
          {p.links?.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className={linkCls}>
              {l.label}
            </a>
          ))}
        </p>
      )}
    </Row>
  )
}
