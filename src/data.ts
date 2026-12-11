// Усі тексти сайту-візитки. Кожен текст має український (uk) та англійський (en) варіант.
// Щоб змінити текст на сайті, достатньо змінити його тут.

export type Lang = 'uk' | 'en'

// Текст двома мовами
export type Text = Record<Lang, string>

// Загальні дані про мене
export const profile = {
  name: { uk: 'Дмитро Полоннський', en: 'Dmytro Polonnsky' } as Text,
  role: { uk: 'Front-end розробник', en: 'Front-end Developer' } as Text,
  // Одне речення під посадою
  tagline: {
    uk: 'Створюю сучасні, швидкі та зручні сайти на React і TypeScript.',
    en: 'I build modern, fast and user-friendly websites with React and TypeScript.',
  } as Text,
  // Фото лежить у папці public. Замініть файл на своє фото (квадратне, від 400×400)
  photo: '/photo-placeholder.svg',
  photoAlt: { uk: 'Фото: Дмитро Полоннський', en: 'Photo: Dmytro Polonnsky' } as Text,
}

// Одна послуга: назва й коротке пояснення
export type Service = {
  title: Text
  text: Text
}

// Блок «Послуги». Нова послуга = ще один об'єкт у масиві items
export const services = {
  title: { uk: 'Чим можу допомогти', en: 'How I can help' } as Text,
  items: [
    {
      title: { uk: 'Сайти-візитки та лендінги', en: 'Business card sites & landing pages' },
      text: {
        uk: 'Односторінкові сайти, які добре виглядають і на телефоні, і на комп’ютері.',
        en: 'One-page websites that look good on both phones and computers.',
      },
    },
    {
      title: { uk: 'Вебзастосунки на React', en: 'React web apps' },
      text: {
        uk: 'Інтерактивні застосунки з реєстрацією, кількома сторінками та збереженням даних.',
        en: 'Interactive apps with sign-up, multiple pages and data storage.',
      },
    },
    {
      title: { uk: 'Доопрацювання сайтів', en: 'Website improvements' },
      text: {
        uk: 'Виправлення верстки, адаптація під мобільні пристрої, нові блоки.',
        en: 'Layout fixes, mobile adaptation and new sections.',
      },
    },
  ] as Service[],
}

// Один контакт. label — напис на кнопці, href — куди веде посилання
export type ContactItem = {
  label: Text
  href: string
  isEmail?: boolean // email відкривається поштовою програмою, а не в новій вкладці
}

// Блок «Контакти»
export const contacts = {
  title: { uk: 'Зв’яжіться зі мною', en: 'Get in touch' } as Text,
  items: [
    { label: { uk: 'Написати на Email', en: 'Send an email' }, href: 'mailto:Dmytropolonnskywork@gmail.com', isEmail: true },
    { label: { uk: 'Telegram', en: 'Telegram' }, href: 'https://t.me/Dmytro_123okorok' },
    { label: { uk: 'LinkedIn', en: 'LinkedIn' }, href: 'https://www.linkedin.com/in/dmytro-polonnsky-0281bb455' },
    { label: { uk: 'GitHub', en: 'GitHub' }, href: 'https://github.com/DmytroPolonnsky' },
    { label: { uk: 'Резюме', en: 'Resume' }, href: 'https://resume-bu8.pages.dev/' },
  ] as ContactItem[],
}

// Дрібні написи інтерфейсу (кнопки, підказки для скрінрідерів)
export const ui = {
  skipToContent: { uk: 'Перейти до змісту', en: 'Skip to content' } as Text,
  switchLang: { uk: 'Switch to English', en: 'Перейти на українську' } as Text,
  themeToDark: { uk: 'Увімкнути темну тему', en: 'Switch to dark theme' } as Text,
  themeToLight: { uk: 'Увімкнути світлу тему', en: 'Switch to light theme' } as Text,
  newTab: { uk: '(відкривається в новій вкладці)', en: '(opens in a new tab)' } as Text,
}

// Футер унизу сторінки
export const footer = {
  text: { uk: 'Дмитро Полоннський', en: 'Dmytro Polonnsky' } as Text,
}
