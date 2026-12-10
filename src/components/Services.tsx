import { services, type Lang } from '../data'

// Блок «Послуги»: короткий список того, з чим можу допомогти
export default function Services({ lang }: { lang: Lang }) {
  return (
    <section aria-labelledby="services-title" className="mt-16">
      <h2 id="services-title" className="text-center text-sm font-medium tracking-widest text-neutral-500 uppercase dark:text-neutral-400">
        {services.title[lang]}
      </h2>

      {/* На телефоні послуги одна під одною, на ширшому екрані — у три колонки */}
      <ul className="mt-8 grid gap-6 sm:grid-cols-3">
        {services.items.map((item) => (
          <li key={item.title.en} className="border-t-2 border-teal-300 pt-4 dark:border-teal-700">
            <h3 className="font-semibold">{item.title[lang]}</h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{item.text[lang]}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
