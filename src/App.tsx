import Header from './components/Header'
import ProfileCard from './components/ProfileCard'
import Services from './components/Services'
import ContactLinks from './components/ContactLinks'
import Footer from './components/Footer'
import { useLanguage } from './hooks/useLanguage'
import { useTheme } from './hooks/useTheme'
import { ui } from './data'

export default function App() {
  const { lang, toggleLang } = useLanguage()
  const { theme, toggleTheme } = useTheme()

  return (
    // min-h-svh + flex-col: футер завжди внизу екрана, навіть якщо вмісту мало
    <div className="flex min-h-svh flex-col">
      {/* Посилання для користувачів клавіатури: видиме лише при фокусі */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-20 focus:rounded-md focus:bg-teal-700 focus:px-4 focus:py-2 focus:text-white"
      >
        {ui.skipToContent[lang]}
      </a>

      <Header lang={lang} theme={theme} onToggleLang={toggleLang} onToggleTheme={toggleTheme} />

      {/* flex-1: основний блок займає весь вільний простір між шапкою та футером */}
      <main id="main" className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-6 py-12">
        <ProfileCard lang={lang} />
        <Services lang={lang} />
        <ContactLinks lang={lang} />
      </main>

      <Footer lang={lang} />
    </div>
  )
}
