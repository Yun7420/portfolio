import { useEffect } from 'react'
import { findCase } from './data/cases'
import { findNote, notes } from './data/notes'

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-rule py-12">
      <h2 className="text-[20px] font-semibold tracking-[-0.01em]">{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  )
}

export function NotePage({ id }: { id: string }) {
  const n = findNote(id)
  useEffect(() => {
    document.title = n ? `${n.title} — 한상윤` : '한상윤'
    return () => {
      document.title = '한상윤'
    }
  }, [n])

  if (!n) {
    return (
      <div className="py-24">
        <p className="text-ink-2">없는 노트입니다.</p>
        <a className="link mt-4 inline-block" href="#/code">코드 노트로</a>
      </div>
    )
  }
  const i = notes.findIndex((x) => x.id === n.id)
  const next = notes[(i + 1) % notes.length]
  const relatedCases = (n.cases ?? []).map(findCase).filter((c) => c !== undefined)
  const relatedNotes = (n.related ?? []).map(findNote).filter((x) => x !== undefined)

  return (
    <article className="pt-12 pb-20 sm:pt-16">
      <a className="link text-[14px]" href="#/code">← 코드 노트</a>
      <p className="num mt-8 text-[14px] text-ink-3">
        {n.project} · {n.period}
      </p>
      <h1 className="mt-2 text-[30px] font-bold tracking-[-0.02em] sm:text-[36px]">{n.title}</h1>
      <p className="mt-5 text-[18px] leading-[1.7] text-ink-2">{n.oneLine}</p>
      <p className="mt-6 text-[14px] leading-[1.7] text-ink-3">
        회사 코드는 원문 그대로 싣지 않는다. 구조·흐름·주석은 유지하고 이름·경로·식별자·오류 코드를 바꾼 일반화본이다.
      </p>

      <div className="mt-12">
        <Block title="문제">
          <div className="space-y-4 text-[16px] leading-[1.9] text-ink-2">
            {n.problem.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          </div>
        </Block>

        {n.options && (
          <Block title="선택지">
            <ul className="space-y-5">
              {n.options.map((o) => (
                <li key={o.name} className={o.chosen ? '' : 'opacity-80'}>
                  <p className="text-[16.5px] font-semibold">
                    {o.name}
                    {o.chosen && <span className="ml-2 text-[13px] font-medium text-accent">선택</span>}
                  </p>
                  <p className="mt-1 text-[15.5px] leading-[1.75] text-ink-2">{o.summary}</p>
                </li>
              ))}
            </ul>
          </Block>
        )}

        <Block title="어떻게 했나">
          <ol className="space-y-4">
            {n.steps.map((s, k) => (
              <li key={s.slice(0, 24)} className="grid gap-1 sm:grid-cols-[2rem_1fr] sm:gap-4">
                <span className="num text-[14px] text-ink-3">{k + 1}</span>
                <span className="text-[15.5px] leading-[1.75] text-ink-2">{s}</span>
              </li>
            ))}
          </ol>
        </Block>

        <Block title="코드">
          <div className="space-y-10">
            {n.blocks.map((b) => (
              <figure key={b.title}>
                <figcaption className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-[14.5px]">
                  <span className="font-medium">{b.title}</span>
                  <span className="font-mono text-[12px] text-ink-3">{b.lang}</span>
                </figcaption>
                <pre className="mt-3 overflow-x-auto rounded-md bg-paper-2 p-5 font-mono text-[13px] leading-[1.7] text-ink-2">
                  <code>{b.source.trimEnd()}</code>
                </pre>
                {(b.note || b.credit) && (
                  <div className="mt-2.5 space-y-1 text-[14px] leading-[1.7] text-ink-3">
                    {b.note && <p>{b.note}</p>}
                    {b.credit && <p>동료 작성 · {b.credit}</p>}
                  </div>
                )}
              </figure>
            ))}
          </div>
        </Block>

        <Block title="코드 포인트">
          <ul className="space-y-3 text-[16px] leading-[1.8] text-ink-2">
            {n.points.map((t) => <li key={t.slice(0, 24)}>{t}</li>)}
          </ul>
        </Block>

        <Block title="한계">
          <ul className="space-y-3 text-[16px] leading-[1.8] text-ink-2">
            {n.limits.map((t) => <li key={t.slice(0, 24)}>{t}</li>)}
          </ul>
        </Block>

        <Block title="면접 질문">
          <dl className="space-y-7">
            {n.questions.map((q) => (
              <div key={q.q}>
                <dt className="text-[16.5px] font-semibold">{q.q}</dt>
                <dd className="mt-2 text-[16px] leading-[1.85] text-ink-2">{q.a}</dd>
              </div>
            ))}
          </dl>
        </Block>

        {n.authorship && (
          <Block title="본인 몫과 팀 몫">
            <p className="text-[15.5px] leading-[1.8] text-ink-2">{n.authorship}</p>
          </Block>
        )}

        {(relatedCases.length > 0 || relatedNotes.length > 0) && (
          <Block title="관련">
            <ul className="space-y-2 text-[15px]">
              {relatedCases.map((c) => (
                <li key={c.id}>
                  사례 · <a className="link" href={`#/case/${c.id}`}>{c.title}</a>
                </li>
              ))}
              {relatedNotes.map((r) => (
                <li key={r.id}>
                  노트 · <a className="link" href={`#/code/${r.id}`}>{r.title}</a>
                </li>
              ))}
            </ul>
          </Block>
        )}

        <p className="border-t border-rule pt-10 text-[15px]">
          다음 노트 · <a className="link" href={`#/code/${next.id}`}>{next.title}</a>
        </p>
      </div>
    </article>
  )
}
