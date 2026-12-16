import { site } from './site'
import type { Theme } from './use-theme'

type Props = { theme: Theme; onToggleTheme: () => void }

export function Header({ theme, onToggleTheme }: Props) {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-5 sm:px-8">
        <a href="/" className="text-[15px] font-semibold tracking-tight">
          {site.nameKo}
        </a>
        <button onClick={onToggleTheme} className="text-[13px] text-muted hover:text-fg">
          {theme === 'dark' ? '라이트' : '다크'}
        </button>
      </div>
    </header>
  )
}
