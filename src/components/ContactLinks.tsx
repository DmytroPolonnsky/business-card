import { ArrowUpRight, Mail } from 'lucide-react'
import { contacts, ui, type Lang } from '../data'

// Спільні класи для всіх кнопок-контактів
const buttonBase =
  'inline-flex items-center gap-2 rounded-full px-5 py-3 text-base font-medium transition-colors'

// Email — головна дія, тому кнопка залита кольором; решта — з рамкою
const primary = 'bg-teal-700 text-white hover:bg-teal-800 dark:bg-teal-300 dark:text-neutral-950 dark:hover:bg-teal-200'
const secondary =
  'border border-neutral-300 hover:border-neutral-900 dark:border-neutral-700 dark:hover:border-neutral-100'

export default function ContactLinks({ lang }: { lang: Lang }) {
  return (
    <section aria-labelledby="contacts-title" className="mt-16 text-center">
      <h2 id="contacts-title" className="text-sm font-medium tracking-widest text-neutral-500 uppercase dark:text-neutral-400">
        {contacts.title[lang]}
      </h2>

      <ul className="mt-8 flex flex-wrap justify-center gap-3">
        {contacts.items.map((item) => (
          <li key={item.href}>
            {item.isEmail ? (
              // Email відкривається поштовою програмою
              <a href={item.href} className={`${buttonBase} ${primary}`}>
                <Mail size={18} aria-hidden="true" />
                {item.label[lang]}
              </a>
            ) : (
              // Інші контакти відкриваються в новій вкладці
              <a href={item.href} target="_blank" rel="noopener noreferrer" className={`${buttonBase} ${secondary}`}>
                {item.label[lang]}
                <ArrowUpRight size={18} aria-hidden="true" />
                <span className="sr-only"> {ui.newTab[lang]}</span>
              </a>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
