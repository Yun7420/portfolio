import { Moon, Sun } from 'lucide-react'
import type { Theme } from '@/shared'
import { owner } from '../../data'

type Props = { theme: Theme; onToggleTheme: () => void }

/** 위쪽 — 이름과 테마 버튼 */
export function Header({ theme, onToggleTheme }: Props) {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-5 sm:px-8">
        <a href="#/" className="text-[15px] font-semibold tracking-tight">
          {owner.nameKo}
        </a>
        <button onClick={onToggleTheme} aria-label={theme === 'dark' ? '밝은 화면으로' : '어두운 화면으로'} className="rounded-md p-2 text-muted hover:text-fg">
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </header>
  )
}
