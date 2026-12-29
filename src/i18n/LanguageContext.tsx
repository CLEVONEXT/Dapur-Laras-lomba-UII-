import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import strings from './kedaiStrings.json'

export type Language = 'id' | 'en'

const STORAGE_KEY = 'kedai-mama-lia-language'

type Dictionary = Record<string, string>

const dictionaries = strings as Record<Language, Dictionary>

interface LanguageContextValue {
  language: Language
  setLanguage: (next: Language) => void
  toggleLanguage: () => void
  t: (key: string) => string
  pick: (copy: { id: string; en: string }) => string
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'id'
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'en' || stored === 'id') return stored
    const queryLang = new URLSearchParams(window.location.search).get('lang')
    if (queryLang === 'en' || queryLang === 'id') return queryLang
  } catch {
    /* storage might be unavailable */
  }
  return 'id'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage)

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* storage might be unavailable */
    }
    document.documentElement.lang = next
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
    document.title = dictionaries[language]['meta.title']
    const description = document.querySelector('meta[name="description"]')
    if (description) description.setAttribute('content', dictionaries[language]['meta.description'])
  }, [language])

  const value = useMemo<LanguageContextValue>(() => {
    const t = (key: string) => dictionaries[language][key] ?? dictionaries.id[key] ?? key
    return {
      language,
      setLanguage,
      toggleLanguage: () => setLanguage(language === 'id' ? 'en' : 'id'),
      t,
      pick: (copy) => copy[language],
    }
  }, [language, setLanguage])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider')
  return context
}