import { Activity, Boxes, Code2, Database, GraduationCap, Layers, Palette, Server, Smartphone, type LucideIcon } from 'lucide-react'
import { Bullets, Chip, Section } from '../components'
import { credentials, education, jobs, skillGroups, training, type Entry } from './data'

const icons: Record<string, LucideIcon> = {
  Language: Code2,
  Framework: Layers,
  'State · Data': Database,
  UI: Palette,
  'Build · Monorepo': Boxes,
  'Quality · Observability': Activity,
  'Infra · DevOps': Server,
  Hybrid: Smartphone,
}

/** 경력 — 재직 이력 · 기술 묶음 · 학력 */
export function ExperienceSection() {
  return (
    <Section id="experience" eyebrow="Experience" title="경력" description="재직 이력과 기술, 학력입니다. 기술 이름은 위 프로젝트의 스택 표기와 같아요." aside="총 3년 9개월" band>
      <h3 className="text-[14px] font-semibold tracking-[0.1em] text-subtle uppercase">재직</h3>
      <ol className="mt-5 space-y-5">
        {jobs.map((j) => (
          <li key={j.company} className="grid gap-x-10 gap-y-4 rounded-2xl border border-line bg-bg p-6 shadow-card sm:grid-cols-[14rem_1fr] sm:p-8">
            <div>
              <p className="text-[18px] font-bold">{j.company}</p>
              <p className="mt-1 text-[15px] text-muted">{j.team}</p>
              <p className="text-[15px] text-muted">{j.title}</p>
              <p className="num mt-3 inline-block rounded-md bg-surface px-2 py-1 text-[13px] text-subtle">{j.period}</p>
            </div>
            <div className="min-w-0">
              {j.summary && <p className="text-[16px] leading-relaxed">{j.summary}</p>}
              {j.groups.map((g, gi) => (
                <div key={gi} className={j.summary || gi > 0 ? 'mt-6' : undefined}>
                  {g.title && <p className="text-[15px] font-semibold text-brand">{g.title}</p>}
                  <Bullets items={g.items} className="mt-2.5" />
                </div>
              ))}
            </div>
          </li>
        ))}
      </ol>

      <h3 className="mt-16 text-[14px] font-semibold tracking-[0.1em] text-subtle uppercase">기술</h3>
      <dl className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((g) => {
          const Icon = icons[g.category] ?? Code2
          return (
            <div key={g.category} className="min-w-0 rounded-2xl border border-line bg-bg p-5 shadow-card">
              <dt className="flex items-center gap-2.5">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                  <Icon size={16} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[15px] leading-tight font-semibold">{g.category}</span>
                  <span className="block text-[12.5px] text-subtle">{g.caption}</span>
                </span>
              </dt>
              <dd className="mt-4 flex flex-wrap gap-1.5">
                {g.items.map((s) => (
                  <Chip key={s}>{s}</Chip>
                ))}
              </dd>
            </div>
          )
        })}
      </dl>

      <h3 className="mt-16 flex items-center gap-2 text-[14px] font-semibold tracking-[0.1em] text-subtle uppercase">
        <GraduationCap size={16} /> 학력 · 교육 · 자격
      </h3>
      <div className="mt-5 grid gap-6 rounded-2xl border border-line bg-bg p-6 shadow-card sm:grid-cols-3 sm:p-8">
        <EntryList title="학력" entries={education} />
        <EntryList title="교육" entries={training} />
        <EntryList title="자격 · 수상" entries={credentials} />
      </div>
    </Section>
  )
}

function EntryList({ title, entries }: { title: string; entries: Entry[] }) {
  return (
    <div className="min-w-0">
      <p className="text-[15px] font-semibold text-brand">{title}</p>
      <ul className="mt-3 space-y-4">
        {entries.map((e) => (
          <li key={e.title + e.period}>
            <p className="text-[15.5px] font-medium">{e.title}</p>
            <p className="mt-0.5 text-[14px] text-muted">{e.org}</p>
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
