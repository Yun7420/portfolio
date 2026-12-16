import { Plus } from 'lucide-react'
import type { CaseStudy } from '../../data'

/** 자주 받는 질문 — 눌러서 펼친다 */
export function Questions({ questions }: { questions: CaseStudy['questions'] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {questions.map((q) => (
        <details key={q.q} className="group py-1">
          <summary className="flex cursor-pointer list-none items-center gap-4 py-4 text-[15.5px] font-semibold">
            {q.q}
            <Plus size={16} className="ml-auto shrink-0 text-subtle transition-transform group-open:rotate-45" />
          </summary>
          <p className="max-w-[66ch] pb-5 text-[16px] leading-[1.85] text-muted">{q.a}</p>
        </details>
      ))}
    </div>
  )
}
