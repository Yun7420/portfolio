import { owner } from '../../data'

export function Footer() {
  return (
    <footer className="mx-auto max-w-4xl border-t border-line px-5 py-8 text-[13px] text-subtle sm:px-8">
      © {new Date().getFullYear()} {owner.nameEn}
    </footer>
  )
}
