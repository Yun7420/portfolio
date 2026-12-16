import { ArrowRight, ArrowUpRight, Briefcase, Mail, MapPin } from 'lucide-react'
import { hrefCase, hrefSection } from '@/shared'
import { jobs } from '../experience/data'
import { intro, proof } from './data'

const now = jobs[0]
const mainStack = ['React', 'TypeScript', 'Next.js', 'Module Federation', 'TanStack Query', 'Tailwind CSS']

/** 첫 화면 — 왼쪽 이름·문장·소개·버튼, 오른쪽 프로필 카드, 아래 대표 숫자 카드 셋 */
export function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -top-48 right-[-10rem] size-[40rem] rounded-full bg-brand/10 blur-[120px]" />
      <div className="relative mx-auto max-w-6xl px-5 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_22rem]">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand-soft px-3 py-1 text-[13px] font-semibold text-brand">
              <span className="size-1.5 rounded-full bg-brand" />
              프론트엔드 개발자 · {intro.meta[2]}
            </p>
            <h1 id="hero-title" className="mt-6 text-[44px] leading-[1.05] font-bold tracking-[-0.03em] sm:text-[64px]">
              한상윤
            </h1>
            <p className="mt-5 max-w-xl text-[22px] leading-[1.4] font-semibold tracking-[-0.02em] sm:text-[28px]">
              측정으로 원인을 찾고,
              <br />
              <span className="text-brand">실사용자 데이터로 다시 확인합니다.</span>
            </p>
            <p className="mt-6 max-w-xl text-[16px] leading-[1.85] text-muted sm:text-[17px]">{intro.summary}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={hrefSection('work')} className="inline-flex items-center gap-2 rounded-lg bg-brand-solid px-5 py-2.5 text-[15px] font-semibold text-brand-fg shadow-card transition-opacity hover:opacity-90">
                대표 사례 보기 <ArrowRight size={16} />
              </a>
              <a href={hrefSection('contact')} className="inline-flex items-center gap-2 rounded-lg border border-line-strong bg-bg px-5 py-2.5 text-[15px] font-semibold transition-colors hover:border-brand hover:text-brand">
                <Mail size={16} /> 연락하기
              </a>
              <a href={intro.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 px-2 text-[15px] text-muted hover:text-fg">
                GitHub <ArrowUpRight size={14} />
              </a>
              <a href={intro.blog} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 px-2 text-[15px] text-muted hover:text-fg">
                기술 블로그 <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <aside aria-label="프로필" className="rounded-2xl border border-line bg-surface p-6 shadow-card">
            <div className="flex items-center gap-4">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-brand-solid text-[24px] font-bold text-brand-fg">H</div>
              <div className="min-w-0">
                <p className="text-[18px] font-bold">한상윤</p>
                <p className="text-[14px] text-muted">Frontend Developer</p>
              </div>
            </div>
            <dl className="mt-6 space-y-3 text-[14.5px]">
              <div className="flex gap-3">
                <dt className="flex w-6 shrink-0 justify-center pt-0.5 text-subtle">
                  <Briefcase size={16} />
                </dt>
                <dd className="min-w-0">
                  <p className="font-semibold">{now.company}</p>
                  <p className="text-muted">
                    {now.team} · {now.title}
                  </p>
                  <p className="num text-[13px] text-subtle">{now.period}</p>
                </dd>
              </div>
              <div className="flex gap-3">
                <dt className="flex w-6 shrink-0 justify-center pt-0.5 text-subtle">
                  <MapPin size={16} />
                </dt>
                <dd className="text-muted">{intro.meta[1]}</dd>
              </div>
              <div className="flex gap-3">
                <dt className="flex w-6 shrink-0 justify-center pt-0.5 text-subtle">
                  <Mail size={16} />
                </dt>
                <dd className="min-w-0 break-all">
                  <a href={`mailto:${intro.email}`} className="hover:text-brand">
                    {intro.email}
                  </a>
                </dd>
              </div>
            </dl>
            <div className="mt-6 border-t border-line pt-5">
              <p className="text-[12px] font-semibold tracking-[0.1em] text-subtle uppercase">주력 스택</p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {mainStack.map((s) => (
                  <span key={s} className="rounded-full border border-line bg-bg px-2.5 py-0.5 text-[13px] text-muted">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>

        <dl className="mt-16 grid gap-4 sm:grid-cols-3">
          {proof.map((p) => (
            <a key={p.caseId} href={hrefCase(p.caseId)} className="group rounded-2xl border border-line bg-surface p-6 shadow-card transition-colors hover:border-brand/40">
              <dt className="text-[14px] font-medium text-muted">{p.label}</dt>
              <dd className="num mt-2 text-[32px] leading-none font-bold tracking-tight text-brand">{p.value}</dd>
              <dd className="mt-2 flex items-center justify-between text-[13px] text-subtle">
                <span>{p.note}</span>
                <span className="inline-flex items-center gap-1 text-brand opacity-0 transition-opacity group-hover:opacity-100">
                  사례 <ArrowRight size={12} />
                </span>
              </dd>
            </a>
          ))}
        </dl>
        <p className="mt-4 text-[13px] text-subtle">숫자는 모두 실제로 측정한 값이고, 측정 조건은 각 사례 안에 적었습니다.</p>
      </div>
    </section>
  )
}
