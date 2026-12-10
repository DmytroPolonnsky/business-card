import { Moon, Sun } from 'lucide-react'
import { ui, type Lang } from '../data'
import type { Theme } from '../hooks/useTheme'

type HeaderProps = {
  lang: Lang
  theme: Theme
  onToggleLang: () => void
  onToggleTheme: () => void
}

// Спільні класи для круглих кнопок-іконок
const iconButton =
  'inline-flex h-10 min-w-10 items-center justify-center rounded-full px-2 text-sm font-medium ' +
  'text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 ' +
  'dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-white'

// На візитці немає меню: у шапці лише перемикачі мови й теми
export default function Header({ lang, theme, onToggleLang, onToggleTheme }: HeaderProps) {
  return (
    <header className="mx-auto flex w-full max-w-3xl justify-end gap-1 px-6 py-4">
      <button type="button" onClick={onToggleLang} aria-label={ui.switchLang[lang]} className={iconButton}>
        {lang === 'uk' ? 'EN' : 'UA'}
      </button>

      <button
        type="button"
        onClick={onToggleTheme}
        aria-label={theme === 'dark' ? ui.themeToLight[lang] : ui.themeToDark[lang]}
        className={iconButton}
      >
        {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
      </button>
    </header>
  )
}
