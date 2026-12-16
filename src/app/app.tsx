import { useEffect } from 'react'
import { CasePage } from '@/pages/case'
import { HomePage } from '@/pages/home'
import { useRoute, useTheme } from '@/shared'
import { Footer, Header } from './components'

/** 전체 틀 — header · content · footer */
export function App() {
  const route = useRoute()
  const { theme, toggle } = useTheme()

  useEffect(() => {
    if (route.name === 'home') window.scrollTo({ top: 0 })
  }, [route.name])

  return (
    <div className="flex min-h-dvh flex-col">
      <Header theme={theme} onToggleTheme={toggle} />
      <main id="main" className="flex-1">
        {route.name === 'case' ? (
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <CasePage id={route.id} />
          </div>
        ) : (
          <HomePage />
        )}
      </main>
      <Footer />
    </div>
  )
}
