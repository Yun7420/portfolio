import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { CodeBlock, hrefSection } from '@/shared'
import { CaseHeader, Chapter, Chart, DetailsTable, EvidenceDrawer, Limits, NextCase, Options, Prose, Questions, Steps } from './components'
import { useCase } from './hooks'

/** 사례 한 편 — 잡지 기사처럼 위에서 아래로. 배치만 하고 각 장은 components/ 에 */
export function CasePage({ id }: { id: string }) {
  const { c, index, next } = useCase(id)
  const [evidence, setEvidence] = useState(false)

  if (!c) {
    return (
      <div className="py-32 text-center">
        <p className="text-muted">찾는 사례가 없어요.</p>
        <a href={hrefSection('work')} className="mt-4 inline-block text-brand">
          대표 사례 목록으로
        </a>
      </div>
    )
  }

  return (
    <article className="pt-10 pb-24">
      <a href={hrefSection('work')} className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg">
        <ArrowLeft size={15} /> 대표 사례
      </a>

      <CaseHeader c={c} index={index} onOpenEvidence={() => setEvidence(true)} />

      <div className="space-y-16">
        <Chapter label="Problem" title="문제">
          <Prose paragraphs={c.problem} />
        </Chapter>

        {c.options && (
          <Chapter label="Options" title="무엇을 두고 고민했나">
            <Options options={c.options} />
          </Chapter>
        )}

        <Chapter label="Approach" title="어떻게 했나">
          <p className="mb-6 max-w-[66ch] text-[16px] leading-relaxed text-muted">{c.flow.caption}</p>
          <Steps steps={c.flow.steps} />
          {c.details && <DetailsTable details={c.details} />}
          {c.code && (
            <figure className="mt-10">
              <CodeBlock source={c.code.source} title={c.code.title} lang={c.code.lang} />
              <figcaption className="mt-2 text-[14px] text-subtle">{c.code.note}</figcaption>
            </figure>
          )}
        </Chapter>

        <Chapter label="Result" title="결과">
          {c.charts.length > 0 ? (
            <div className="space-y-10">
              {c.charts.map((ch) => (
                <Chart key={ch.title} chart={ch} />
              ))}
            </div>
          ) : (
            <p className="max-w-[66ch] text-[16px] leading-relaxed text-muted">{c.conditions[0]}</p>
          )}
        </Chapter>

        <Chapter label="Limits" title="한계와 남긴 것">
          <Limits limits={c.limits} />
        </Chapter>

        <Chapter label="Q&A" title="자주 받는 질문">
          <Questions questions={c.questions} />
        </Chapter>
      </div>

      <NextCase next={next} />
      <EvidenceDrawer c={c} open={evidence} onClose={() => setEvidence(false)} />
    </article>
  )
}
