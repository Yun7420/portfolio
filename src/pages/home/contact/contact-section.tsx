import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { useEffect, useState } from 'react'
import { SectionTitle } from '../components'
import { contactEmail, contactLinks } from './data'

/** 연락 — 메일 주소 크게 + 복사, 그 아래 밖으로 나가는 링크 */
export function ContactSection() {
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), 1800)
    return () => clearTimeout(t)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail)
      setCopied(true)
    } catch {
      /* 복사가 막힌 환경 — 주소는 그대로 보이니 직접 긁으면 된다 */
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 border-t border-line py-20">
      <SectionTitle id="contact-title" title="연락">
        이력서·면접·협업 제안은 메일로 주세요. 하루 안에 답합니다.
      </SectionTitle>

      <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-3">
        <a href={`mailto:${contactEmail}`} className="text-2xl font-bold tracking-tight break-all hover:text-brand sm:text-[32px]">
          {contactEmail}
        </a>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 py-1.5 text-[14px] text-muted transition-colors hover:border-line-strong hover:text-fg"
          aria-live="polite"
        >
          {copied ? <Check size={14} className="text-brand" /> : <Copy size={14} />}
          {copied ? '복사됨' : '주소 복사'}
        </button>
      </div>

      <ul className="mt-12 grid gap-x-8 gap-y-6 border-t border-line pt-8 sm:grid-cols-4">
        {contactLinks.map((l) => (
          <li key={l.href} className="min-w-0">
            <a href={l.href} target="_blank" rel="noreferrer" className="group block">
              <p className="inline-flex items-center gap-1 font-semibold transition-colors group-hover:text-brand">
                {l.label} <ArrowUpRight size={14} className="text-subtle transition-colors group-hover:text-brand" />
              </p>
              <p className="mt-1 text-[14px] text-subtle">{l.caption}</p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
