import { owner } from '../../data'

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-4xl px-5 py-8 text-[13px] text-subtle sm:px-8">
        © {new Date().getFullYear()} {owner.nameEn}
      </div>
    </footer>
  )
}
