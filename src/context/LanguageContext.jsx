import { createContext, useContext, useState, useEffect } from 'react'
import { translations } from '@/i18n/translations'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('ofuq-lang')
    return (saved === 'ar' || saved === 'en') ? saved : 'en'
  })

  const dir = language === 'ar' ? 'rtl' : 'ltr'

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = dir
    localStorage.setItem('ofuq-lang', language)
  }, [language, dir])

  const toggleLanguage = () => setLanguage((l) => (l === 'en' ? 'ar' : 'en'))

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t: translations[language],
        dir,
        toggleLanguage,
      }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
