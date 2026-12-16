import { useEffect, useState, useSyncExternalStore } from 'react'
import { CasePage } from './case-page'
import { profile } from './data/profile'
import { About } from './sections/about'
import { Cases } from './sections/cases'
import { Contact } from './sections/contact'
import { Experience } from './sections/experience'
import { Intro } from './sections/intro'
import { Notes } from './sections/notes'
import { Projects } from './sections/projects'
import { NotePage } from './note-page'

const year = new Date().getFullYear()

const nav = [
  ['work', '대표 사례'],
  ['projects', '프로젝트'],
  ['code', '코드 노트'],
  ['experience', '경력'],
  ['about', '일하는 방식'],
  ['contact', '연락'],
] as const

const sub = (cb: () => void) => {
  window.addEventListener('hashchange', cb)
  return () => window.removeEventListener('hashchange', cb)
}
const useHash = () => useSyncExternalStore(sub, () => window.location.hash, () => '')

/** #/case/<id> 는 사례 페이지, #/code/<id> 는 코드 노트, 그 밖(#/work 같은 섹션 포함)은 홈 */
function parse(hash: string) {
  const path = hash.replace(/^#\/?/, '')
  const [head, id] = path.split('/')
  if (head === 'case' && id) return { page: 'case' as const, id }
  if (head === 'code' && id) return { page: 'note' as const, id }
  return { page: 'home' as const, section: head }
}

/** 홈에서 화면 위쪽에 걸린 섹션 — 왼쪽 메뉴의 현재 위치 표시용 */
function useActive(enabled: boolean) {
  const [active, setActive] = useState('')
  useEffect(() => {
    if (!enabled) return
    const els = nav.map(([id]) => document.getElementById(id)).filter((e): e is HTMLElement => Boolean(e))
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (hit) setActive(hit.target.id)
      },
      { rootMargin: '-20% 0px -70% 0px' },
    )
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [enabled])
  return enabled ? active : ''
}

export function App() {
  const route = parse(useHash())
  const key = route.page === 'home' ? route.section : `${route.page}/${route.id}`
  const active = useActive(route.page === 'home')

  useEffect(() => {
    if (route.page !== 'home') {
      window.scrollTo({ top: 0 })
      return
    }
    const el = route.section ? document.getElementById(route.section) : null
    if (el) el.scrollIntoView({ block: 'start' })
    else window.scrollTo({ top: 0 })
  }, [route.page, route.section, key])

  return (
    <div className="mx-auto max-w-[82rem] lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-x-10 lg:px-8">
      <aside className="px-5 pt-8 pb-6 sm:px-8 lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col lg:px-0 lg:py-16">
        <a href="#/" className="block">
          <img src="/profile.jpg" alt="" width={64} height={64} className="size-16 rounded-full object-cover" />
          <p className="mt-5 text-[22px] font-bold tracking-[-0.02em]">{profile.name}</p>
          <p className="mt-0.5 text-[14.5px] text-ink-3">{profile.role}</p>
        </a>

        <nav className="mt-8 flex gap-x-5 overflow-x-auto text-[14.5px] lg:mt-14 lg:flex-col lg:gap-y-3">
          {nav.map(([id, label]) => {
            const on = active === id
            return (
              <a key={id} href={`#/${id}`} aria-current={on ? 'true' : undefined} className={`flex shrink-0 items-center gap-3 transition-colors ${on ? 'text-ink' : 'text-ink-3 hover:text-ink'}`}>
                <span aria-hidden className={`hidden h-px bg-ink transition-all lg:block ${on ? 'w-6' : 'w-0'}`} />
                {label}
              </a>
            )
          })}
        </nav>

        <div className="mt-8 hidden flex-col gap-y-2 text-[14px] lg:mt-auto lg:flex">
          <a className="text-ink-2 hover:text-ink" href={`mailto:${profile.email}`}>{profile.email}</a>
          <a className="text-ink-2 hover:text-ink" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a className="text-ink-2 hover:text-ink" href={profile.blog} target="_blank" rel="noreferrer">기술 블로그</a>
        </div>
        
      </aside>

      <div className="flex min-h-dvh flex-col bg-paper px-5 sm:px-8 lg:max-w-[54rem] lg:border-x lg:border-rule lg:px-14">
        <main className="flex-1">
          {route.page === 'case' ? (
            <CasePage id={route.id} />
          ) : route.page === 'note' ? (
            <NotePage id={route.id} />
          ) : (
            <>
              <Intro />
              <Cases />
              <Projects />
              <Notes />
              <Experience />
              <About />
              <Contact />
            </>
          )}
        </main>
        <footer className="flex flex-wrap items-center justify-between gap-y-2 border-t border-rule py-8 text-[13.5px] text-ink-3">
          <span>© {year} {profile.name}</span>
          <a className="hover:text-ink" href="https://github.com/Yun7420/portfolio" target="_blank" rel="noreferrer">이 사이트의 소스</a>
        </footer>
      </div>
    </div>
  )
}
