import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { useEffect, useState } from 'react'
import { contactEmail, contactLinks } from './data'

/** 연락 — 파란 띠 안에 메일 주소 크게, 복사 버튼, 바깥 링크 */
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
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-16">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="relative overflow-hidden rounded-3xl bg-brand-solid px-6 py-14 text-brand-fg shadow-card sm:px-12 sm:py-16">
          <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-white/10 blur-3xl" />
          <p className="text-[13px] font-semibold tracking-[0.12em] uppercase opacity-80">Contact</p>
          <h2 id="contact-title" className="mt-2 text-[30px] leading-tight font-bold tracking-[-0.02em] sm:text-[36px]">
            함께 일할 이야기, 메일로 주세요.
          </h2>
          <p className="mt-3 max-w-xl text-[16px] leading-relaxed opacity-85">이력서 · 면접 · 협업 제안 모두 환영합니다. 하루 안에 답합니다.</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={`mailto:${contactEmail}`} className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-[15px] font-semibold text-brand transition-opacity hover:opacity-90">
              <Mail size={16} /> {contactEmail}
            </a>
            <button type="button" onClick={copy} aria-live="polite" className="inline-flex items-center gap-1.5 rounded-lg border border-white/40 px-4 py-2.5 text-[14px] font-medium transition-colors hover:bg-white/10">
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? '복사됨' : '주소 복사'}
            </button>
          </div>

          <ul className="mt-10 grid gap-x-8 gap-y-5 border-t border-white/20 pt-8 sm:grid-cols-4">
            {contactLinks.map((l) => (
              <li key={l.href} className="min-w-0">
                <a href={l.href} target="_blank" rel="noreferrer" className="group block">
                  <p className="inline-flex items-center gap-1 text-[15px] font-semibold">
                    {l.label} <ArrowUpRight size={14} className="opacity-70 transition-opacity group-hover:opacity-100" />
                  </p>
                  <p className="mt-0.5 text-[13px] opacity-75">{l.caption}</p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
