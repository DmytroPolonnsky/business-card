// Усі тексти сайту-візитки. Кожен текст має український (uk) та англійський (en) варіант.
// Щоб змінити текст на сайті, достатньо змінити його тут.

export type Lang = 'uk' | 'en'

// Текст двома мовами
export type Text = Record<Lang, string>

// Загальні дані про мене
export const profile = {
  name: { uk: 'Дмитро Полоннський', en: 'Dmytro Polonnsky' } as Text,
  role: { uk: 'Front-end розробник', en: 'Front-end Developer' } as Text,
}

// Дрібні написи інтерфейсу (кнопки, підказки для скрінрідерів)
export const ui = {
  skipToContent: { uk: 'Перейти до змісту', en: 'Skip to content' } as Text,
  switchLang: { uk: 'Switch to English', en: 'Перейти на українську' } as Text,
  themeToDark: { uk: 'Увімкнути темну тему', en: 'Switch to dark theme' } as Text,
  themeToLight: { uk: 'Увімкнути світлу тему', en: 'Switch to light theme' } as Text,
}

// Футер унизу сторінки
export const footer = {
  text: { uk: 'Дмитро Полоннський', en: 'Dmytro Polonnsky' } as Text,
}
