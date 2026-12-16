import { groupNotes } from '../data/notes'
import { Section } from '../ui'

/** 코드 노트 — 실무 코드를 다시 꺼내 보기 위한 기록. 프로젝트별로 묶어 제목 · 한 줄 */
export function Notes() {
  return (
    <Section id="code" title="코드 노트">
      <p className="max-w-[34rem] text-[15.5px] leading-[1.75] text-ink-2">
        실무에서 쓴 코드를 문제 · 선택지 · 코드 · 한계 순서로 다시 적은 것. 회사 코드는 구조와 흐름만 남기고 이름·경로·식별자를 바꾼 일반화본이다.
      </p>
      <div className="mt-10 space-y-12">
        {groupNotes().map(([project, list]) => (
          <div key={project}>
            <h3 className="num text-[14px] text-ink-3">{project}</h3>
            <ol className="mt-4 divide-y divide-rule border-y border-rule">
              {list.map((n) => (
                <li key={n.id}>
                  <a href={`#/code/${n.id}`} className="group grid gap-1 py-4 sm:grid-cols-[1fr_7rem] sm:gap-6">
                    <span>
                      <span className="text-[16.5px] font-semibold tracking-[-0.01em] group-hover:text-accent">{n.title}</span>
                      <span className="mt-1 block text-[14.5px] leading-[1.7] text-ink-2">{n.oneLine}</span>
                    </span>
                    <span className="num text-[13.5px] text-ink-3 sm:text-right">{n.period}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </Section>
  )
}
