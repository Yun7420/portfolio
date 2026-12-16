import { owner } from '../../data'

export function Footer() {
  return (
    <footer className="mx-auto max-w-6xl px-5 py-10 text-[14px] text-subtle sm:px-8">
      © {new Date().getFullYear()} {owner.nameEn}
    </footer>
  )
}
