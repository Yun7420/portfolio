import { WorkRow } from './components'
import { caseList } from './data'

/** 대표 사례 — 카드 격자 대신 목차처럼 한 줄씩 */
export function WorkSection() {
  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-20 py-20">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="work-title" className="text-2xl font-bold tracking-tight sm:text-3xl">
          대표 사례
        </h2>
        <span className="num text-sm text-subtle">{caseList.length}편</span>
      </div>
      <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-muted">결과보다 「왜 그렇게 했는지」를 적었습니다. 고르지 않은 선택지와 한계도 함께요.</p>

      <ol className="mt-10 border-t border-line">
        {caseList.map((c, i) => (
          <WorkRow key={c.id} c={c} index={i} />
        ))}
      </ol>
    </section>
  )
}
