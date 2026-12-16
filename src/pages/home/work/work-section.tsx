import { hrefCase } from '@/shared'
import { linkCls, Row, Section } from '../components'
import { caseList } from './data'

/** 대표 사례 — 기간 · 제목(링크) · 프로젝트와 대표 숫자 · 한 문장 */
export function WorkSection() {
  return (
    <Section id="work" title="대표 사례">
      <ul className="space-y-7">
        {caseList.map((c) => (
          <li key={c.id}>
            <Row when={c.period}>
              <h3 className="text-[17px] leading-6 font-semibold break-keep">
                <a href={hrefCase(c.id)} className={linkCls}>
                  {c.title}
                </a>
              </h3>
              <p className="mt-1 text-[14px] text-subtle">
                {c.project} · <span className="num">{c.headline.value}</span> {c.headline.label}
              </p>
              <p className="mt-2 text-[15px] leading-[1.75] text-muted">{c.oneLine}</p>
            </Row>
          </li>
        ))}
      </ul>
    </Section>
  )
}
