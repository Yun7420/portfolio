import { useEffect } from 'react'
import { CasePage } from '@/pages/case'
import { HomePage } from '@/pages/home'
import { useActiveSection, useRoute, useTheme } from '@/shared'
import { Footer, Header } from './components'
import { sectionIds } from './nav'

/** 전체 틀 — 위쪽 메뉴, 주소에 맞는 페이지, 바닥글. 홈은 섹션마다 가로 띠를 가지므로 폭 제한을 섹션이 맡는다 */
export function App() {
  const route = useRoute()
  const { theme, toggle } = useTheme()
  const active = useActiveSection(sectionIds, route.name === 'home')

  // #/work 처럼 섹션 해시로 들어오면 그 섹션으로 스크롤
  const section = route.name === 'home' ? route.section : undefined
  useEffect(() => {
    if (route.name !== 'home') return
    const el = section ? document.getElementById(section) : null
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    else if (!section) window.scrollTo({ top: 0 })
  }, [route.name, section])

  return (
    <div className="min-h-dvh">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-md focus:bg-brand-solid focus:px-3 focus:py-2 focus:text-brand-fg">
        본문으로 건너뛰기
      </a>
      <Header route={route} active={active} theme={theme} onToggleTheme={toggle} />
      <main id="main">{route.name === 'case' ? <div className="mx-auto max-w-5xl px-5 sm:px-8"><CasePage id={route.id} /></div> : <HomePage />}</main>
      <Footer />
    </div>
  )
}
