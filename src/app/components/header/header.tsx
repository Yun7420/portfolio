import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { cn, hrefSection, type Route, type Theme } from '@/shared'
import { owner } from '../../data'
import { navItems } from '../../nav'

type Props = { route: Route; active: string; theme: Theme; onToggleTheme: () => void }

export function Header({ route, active, theme, onToggleTheme }: Props) {
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isHome = route.name === 'home'

  return (
    <header className={cn('sticky top-0 z-40 transition-colors', scrolled || menu ? 'border-b border-line bg-bg/85 backdrop-blur-md' : 'border-b border-transparent')}>
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-5 sm:px-8">
        <a href="#/" className="group flex items-center gap-2.5">
          <span className="size-2 rounded-full bg-brand shadow-[0_0_12px_var(--brand)]" />
          <span className="text-[16px] font-semibold tracking-tight">{owner.nameKo}</span>
          <span className="hidden text-[14px] text-subtle sm:inline">Frontend</span>
        </a>

        <nav aria-label="페이지" className="ml-auto hidden items-center gap-1 md:flex">
          {navItems.map((n) => {
            const on = isHome && active === n.id
            return (
              <a key={n.id} href={hrefSection(n.id)} aria-current={on ? 'true' : undefined} className={cn('rounded-md px-3 py-1.5 text-sm transition-colors', on ? 'text-fg' : 'text-muted hover:text-fg')}>
                {n.label}
                <span aria-hidden className={cn('mx-auto mt-0.5 block h-px bg-brand transition-all', on ? 'w-4' : 'w-0')} />
              </a>
            )
          })}
        </nav>

        <div className="ml-auto flex items-center gap-1 md:ml-2">
          <button onClick={onToggleTheme} aria-label={theme === 'dark' ? '밝은 화면으로' : '어두운 화면으로'} className="rounded-md p-2 text-muted hover:text-fg">
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button onClick={() => setMenu((v) => !v)} aria-label={menu ? '메뉴 닫기' : '메뉴 열기'} aria-expanded={menu} className="rounded-md p-2 text-muted hover:text-fg md:hidden">
            {menu ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menu && (
        <nav aria-label="페이지" className="border-t border-line px-5 py-3 md:hidden">
          {navItems.map((n) => (
            <a key={n.id} href={hrefSection(n.id)} onClick={() => setMenu(false)} className="block py-2.5 text-[16px] text-muted hover:text-fg">
              {n.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
