import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { LANGUAGE_STORAGE_KEY } from '../config.js'
import { safeLocalStorage } from '../utils/helpers.js'
import en from './locales/en.json'
import hi from './locales/hi.json'

const initialLanguage = safeLocalStorage.get(LANGUAGE_STORAGE_KEY) === 'hi' ? 'hi' : 'en'

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    hi: { translation: hi },
  },
  lng: initialLanguage,
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

document.documentElement.lang = i18n.language
document.title = i18n.t('app.title')

i18n.on('languageChanged', (lng) => {
  document.documentElement.lang = lng
  document.title = i18n.t('app.title')
  safeLocalStorage.set(LANGUAGE_STORAGE_KEY, lng)
})

export default i18n
