import { useEffect } from 'react'
import { cases, findCase, type Chart } from './data/cases'
import { findNote, notesForCase } from './data/notes'

function H2({ children }: { children: string }) {
  return <h2 className="text-[20px] font-semibold tracking-[-0.01em]">{children}</h2>
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-rule py-12">
      <H2>{title}</H2>
      <div className="mt-6">{children}</div>
    </section>
  )
}

function ChartTable({ chart }: { chart: Chart }) {
  if (chart.kind === 'bars') {
    return (
      <table className="num w-full text-[15px]">
        <caption className="pb-3 text-left text-[14px] text-ink-3">
          {chart.title} ({chart.unit}{chart.lowerIsBetter ? ', 작을수록 좋음' : ''})
        </caption>
        <tbody className="divide-y divide-rule">
          {chart.items.map((it) => (
            <tr key={it.label}>
              <td className="py-2 pr-4 text-ink-2">{it.label}</td>
              <td className={`py-2 text-right ${it.stage === 'after' ? 'font-semibold' : 'text-ink-2'}`}>{it.display ?? it.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    )
  }
  return (
    <table className="num w-full text-[15px]">
      <caption className="pb-3 text-left text-[14px] text-ink-3">{chart.title}</caption>
      <thead className="text-[13px] text-ink-3">
        <tr>
          <th className="pb-2 text-left font-normal" />
          <th className="pb-2 text-right font-normal">good</th>
          <th className="pb-2 text-right font-normal">needs improvement</th>
          <th className="pb-2 text-right font-normal">poor</th>
          <th className="pb-2 text-right font-normal">표본</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-rule">
        {chart.rows.map((r) => (
          <tr key={r.label}>
            <td className="py-2 pr-4 text-ink-2">{r.label}</td>
            <td className="py-2 text-right">{r.good}%</td>
            <td className="py-2 text-right">{r.ni}%</td>
            <td className="py-2 text-right">{r.poor}%</td>
            <td className="py-2 text-right text-ink-3">{r.sample ?? ''}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function CasePage({ id }: { id: string }) {
  const c = findCase(id)
  useEffect(() => {
    document.title = c ? `${c.title} — 한상윤` : '한상윤'
    return () => {
      document.title = '한상윤'
    }
  }, [c])

  if (!c) {
    return (
      <div className="py-24">
        <p className="text-ink-2">없는 사례입니다.</p>
        <a className="link mt-4 inline-block" href="#/">홈으로</a>
      </div>
    )
  }
  const i = cases.findIndex((x) => x.id === c.id)
  const next = cases[(i + 1) % cases.length]
  const related = notesForCase(c.id)

  return (
    <article className="pt-12 pb-20 sm:pt-16">
      <a className="link text-[14px]" href="#/work">← 대표 사례</a>
      <p className="num mt-8 text-[14px] text-ink-3">
        {c.project} · {c.period}
      </p>
      <h1 className="mt-2 text-[30px] font-bold tracking-[-0.02em] sm:text-[36px]">{c.title}</h1>
      <p className="mt-5 text-[18px] leading-[1.7] text-ink-2">{c.oneLine}</p>

      <dl className="num mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-rule pt-8 sm:grid-cols-4">
        {c.kpis.map((k) => (
          <div key={k.label}>
            <dt className="text-[13px] text-ink-3">{k.label}</dt>
            <dd className="mt-1 text-[22px] font-semibold tracking-[-0.01em]">
              {k.before && <span className="mr-1.5 text-[15px] font-normal text-ink-3 line-through decoration-rule-2">{k.before}</span>}
              {k.after}
            </dd>
            {(k.delta || k.hint) && <dd className="text-[13px] text-ink-3">{[k.delta, k.hint].filter(Boolean).join(' · ')}</dd>}
          </div>
        ))}
      </dl>

      <div className="mt-12">
        <Block title="문제">
          <div className="space-y-4 text-[16px] leading-[1.9] text-ink-2">
            {c.problem.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          </div>
        </Block>

        {c.options && (
          <Block title="선택지">
            <ul className="space-y-6">
              {c.options.map((o) => (
                <li key={o.name} className={o.chosen ? '' : 'opacity-80'}>
                  <p className="text-[16.5px] font-semibold">
                    {o.name}
                    {o.chosen && <span className="ml-2 text-[13px] font-medium text-accent">선택</span>}
                  </p>
                  <p className="mt-1 text-[15.5px] leading-[1.75] text-ink-2">{o.summary}</p>
                  <div className="mt-2 grid gap-x-8 gap-y-1 text-[14.5px] leading-[1.7] sm:grid-cols-2">
                    <ul className="text-ink-2">{o.pros.map((t) => <li key={t}>+ {t}</li>)}</ul>
                    <ul className="text-ink-3">{o.cons.map((t) => <li key={t}>− {t}</li>)}</ul>
                  </div>
                </li>
              ))}
            </ul>
          </Block>
        )}

        <Block title="어떻게 했나">
          <p className="text-[15.5px] leading-[1.75] text-ink-2">{c.flow.caption}</p>
          <ol className="mt-6 space-y-4">
            {c.flow.steps.map((s, n) => (
              <li key={s.title} className="grid gap-1 sm:grid-cols-[2rem_11rem_1fr] sm:gap-4">
                <span className="num text-[14px] text-ink-3">{n + 1}</span>
                <span className="text-[15.5px] font-medium">{s.title}</span>
                <span className="text-[15.5px] leading-[1.7] text-ink-2">{s.detail}</span>
              </li>
            ))}
          </ol>
          {c.code && (
            <figure className="mt-8">
              <figcaption className="text-[14px] text-ink-3">
                {c.code.title} — {c.code.note}
              </figcaption>
              <pre className="mt-3 overflow-x-auto rounded-md bg-paper-2 p-5 font-mono text-[13px] leading-[1.7] text-ink-2">
                <code>{c.code.source}</code>
              </pre>
            </figure>
          )}
          {c.codeNotes && c.codeNotes.length > 0 && (
            <div className="mt-8 text-[15px] leading-[1.7]">
              <p className="text-[14px] text-ink-3">코드는 코드 노트에 있습니다 — 구조·흐름·주석은 그대로 두고 이름만 바꾼 일반화본</p>
              <ul className="mt-2 space-y-1">
                {c.codeNotes.map((id) => {
                  const n = findNote(id)
                  return n ? (
                    <li key={id}>
                      <a className="link" href={`#/code/${n.id}`}>{n.title}</a>
                      <span className="text-ink-3"> · 코드 {n.blocks.length}블록</span>
                    </li>
                  ) : null
                })}
              </ul>
            </div>
          )}
          {c.details && (
            <div className="mt-8">
              <p className="pb-3 text-[14px] text-ink-3">{c.details.title}</p>
              <dl className="divide-y divide-rule border-y border-rule text-[15px]">
              {c.details.rows.map(([k, v]) => (
                <div key={k} className="grid gap-1 py-3 sm:grid-cols-[11rem_1fr] sm:gap-6">
                  <dt className="text-ink-3">{k}</dt>
                  <dd className="leading-[1.7] text-ink-2">{v}</dd>
                </div>
              ))}
              </dl>
            </div>
          )}
        </Block>

        <Block title="결과">
          {c.ops && (
            <div className={c.charts.length > 0 ? 'mb-10' : ''}>
              <p className="pb-3 text-[14px] text-ink-3">{c.ops.title}</p>
              <dl className="divide-y divide-rule border-y border-rule text-[15px]">
                {c.ops.rows.map(([k, v]) => (
                  <div key={k} className="grid gap-1 py-3 sm:grid-cols-[11rem_1fr] sm:gap-6">
                    <dt className="text-ink-3">{k}</dt>
                    <dd className="leading-[1.7] text-ink-2">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
          <div className="space-y-10">
            {c.charts.map((ch) => <ChartTable key={ch.title} chart={ch} />)}
          </div>
          <h3 className="mt-10 text-[15px] font-semibold">측정 조건</h3>
          <ul className="mt-3 space-y-1.5 text-[15px] leading-[1.7] text-ink-2">
            {c.conditions.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </Block>

        <Block title="한계">
          <ul className="space-y-3 text-[16px] leading-[1.8] text-ink-2">
            {c.limits.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </Block>

        <Block title="자주 받는 질문">
          <dl className="space-y-7">
            {c.questions.map((q) => (
              <div key={q.q}>
                <dt className="text-[16.5px] font-semibold">{q.q}</dt>
                <dd className="mt-2 text-[16px] leading-[1.85] text-ink-2">{q.a}</dd>
              </div>
            ))}
          </dl>
        </Block>

        {related.length > 0 && (
          <Block title="관련 코드 노트">
            <ul className="space-y-2 text-[15px]">
              {related.map((n) => (
                <li key={n.id}>
                  <a className="link" href={`#/code/${n.id}`}>{n.title}</a>
                  <span className="text-ink-3"> · {n.oneLine}</span>
                </li>
              ))}
            </ul>
          </Block>
        )}

        <p className="border-t border-rule pt-10 text-[15px]">
          다음 사례 · <a className="link" href={`#/case/${next.id}`}>{next.title}</a>
        </p>
      </div>
    </article>
  )
}
