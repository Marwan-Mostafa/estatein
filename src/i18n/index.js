import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import ar from './ar.json';
import en from './en.json';
import { DEFAULT_LANGUAGE, LANGUAGES } from './languages.js';

function syncDocument(language) {
  const { dir } = LANGUAGES[language];
  document.documentElement.lang = language;
  document.documentElement.dir = dir;
}

i18next.on('languageChanged', syncDocument);

i18next.use(initReactI18next).init({
  resources: { en: { translation: en }, ar: { translation: ar } },
  lng: DEFAULT_LANGUAGE,
  fallbackLng: DEFAULT_LANGUAGE,
  supportedLngs: Object.keys(LANGUAGES),
  // React already escapes text.
  interpolation: { escapeValue: false },
});

export default i18next;
