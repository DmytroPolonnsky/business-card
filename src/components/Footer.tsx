import { footer, type Lang } from '../data'

export default function Footer({ lang }: { lang: Lang }) {
  // Поточний рік рахується автоматично
  const year = new Date().getFullYear()

  return (
    <footer className="mx-auto w-full max-w-3xl px-6 py-8 text-center text-sm text-neutral-500 dark:text-neutral-400">
      © {year} {footer.text[lang]}
    </footer>
  )
}
