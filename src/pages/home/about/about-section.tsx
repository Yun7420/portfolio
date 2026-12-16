import { SectionTitle } from '../components'
import { aboutEntries } from './data'

/** 일하는 방식 — 자기소개서 네 꼭지, 제목은 왼쪽 · 글은 오른쪽 */
export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-20 border-t border-line py-20">
      <SectionTitle id="about-title" title="일하는 방식" aside={`${aboutEntries.length}가지`}>
        실제로 있었던 일로 적었습니다. 모두 위의 프로젝트 어딘가에서 나온 이야기예요.
      </SectionTitle>

      <ol className="mt-10 border-t border-line">
        {aboutEntries.map((e, i) => (
          <li key={e.key} className="grid gap-x-10 gap-y-4 border-b border-line py-10 sm:grid-cols-[3rem_16rem_1fr]">
            <span className="num font-mono text-sm text-subtle">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="text-lg font-bold tracking-tight sm:text-xl">{e.title}</h3>
            <div className="min-w-0 space-y-4 text-[15px] leading-[1.85] text-muted">
              {e.paragraphs.map((p, pi) => (
                <p key={pi}>{p}</p>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
