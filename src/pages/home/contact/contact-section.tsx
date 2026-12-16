import { linkCls, Section } from '../components'
import { contactEmail, contactLinks } from './data'

/** 연락 — 메일 주소와 바깥 링크 */
export function ContactSection() {
  return (
    <Section id="contact" title="연락">
      <p className="text-[16px]">
        <a href={`mailto:${contactEmail}`} className={linkCls}>
          {contactEmail}
        </a>
      </p>
      <ul className="mt-5 space-y-1.5 text-[15px]">
        {contactLinks.map((l) => (
          <li key={l.href}>
            <a href={l.href} target="_blank" rel="noreferrer" className={linkCls}>
              {l.label}
            </a>
            <span className="text-subtle"> · {l.caption}</span>
          </li>
        ))}
      </ul>
    </Section>
  )
}
