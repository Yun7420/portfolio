import { useEffect, useSyncExternalStore } from 'react'
import { CasePage } from './case-page'
import { profile } from './data/profile'
import { About } from './sections/about'
import { Cases } from './sections/cases'
import { Contact } from './sections/contact'
import { Experience } from './sections/experience'
import { Intro } from './sections/intro'
import { Projects } from './sections/projects'

const year = new Date().getFullYear()

const nav = [
  ['work', '사례'],
  ['projects', '프로젝트'],
  ['experience', '경력'],
  ['about', '일하는 방식'],
  ['contact', '연락'],
] as const

const sub = (cb: () => void) => {
  window.addEventListener('hashchange', cb)
  return () => window.removeEventListener('hashchange', cb)
}
const useHash = () => useSyncExternalStore(sub, () => window.location.hash, () => '')

/** #/case/<id> 는 사례 페이지, 그 밖(#/work 같은 섹션 포함)은 홈 */
function parse(hash: string) {
  const path = hash.replace(/^#\/?/, '')
  const [head, id] = path.split('/')
  return head === 'case' && id ? { page: 'case' as const, id } : { page: 'home' as const, section: head }
}

export function App() {
  const route = parse(useHash())
  const key = route.page === 'case' ? `case/${route.id}` : route.section

  useEffect(() => {
    if (route.page === 'case') {
      window.scrollTo({ top: 0 })
      return
    }
    const el = route.section ? document.getElementById(route.section) : null
    if (el) el.scrollIntoView({ block: 'start' })
    else window.scrollTo({ top: 0 })
  }, [route.page, route.section, key])

  return (
    <div className="mx-auto flex min-h-dvh max-w-[46rem] flex-col px-5 sm:px-6">
      <header className="flex h-16 items-center justify-between">
        <a href="#/" className="text-[15px] font-semibold tracking-[-0.01em]">
          {profile.name}
        </a>
        <nav className="flex gap-x-4 text-[14px] text-ink-3 sm:gap-x-5">
          {nav.map(([id, label]) => (
            <a key={id} href={`#/${id}`} className="transition-colors hover:text-ink">
              {label}
            </a>
          ))}
        </nav>
      </header>

      <main className="flex-1">
        {route.page === 'case' ? (
          <CasePage id={route.id} />
        ) : (
          <>
            <Intro />
            <Cases />
            <Projects />
            <Experience />
            <About />
            <Contact />
          </>
        )}
      </main>

      <footer className="flex flex-wrap items-center justify-between gap-y-2 border-t border-rule py-8 text-[13.5px] text-ink-3">
        <span>© {year} {profile.name}</span>
        <span className="flex gap-x-4">
          <a className="hover:text-ink" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a className="hover:text-ink" href={profile.blog} target="_blank" rel="noreferrer">블로그</a>
          <a className="hover:text-ink" href="https://github.com/Yun7420/portfolio" target="_blank" rel="noreferrer">소스</a>
        </span>
      </footer>
    </div>
  )
}
