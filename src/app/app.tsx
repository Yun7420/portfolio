import { Footer } from './footer'
import { Header } from './header'
import { useTheme } from './use-theme'

/** 전체 틀 — header · content · footer */
export function App() {
  const { theme, toggle } = useTheme()
  return (
    <div className="flex min-h-dvh flex-col">
      <Header theme={theme} onToggleTheme={toggle} />
      <main id="main" className="mx-auto w-full max-w-4xl flex-1 px-5 sm:px-8" />
      <Footer />
    </div>
  )
}
