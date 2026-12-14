import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { env } from '@/shared/config/env';
import en from './en.json';
import ar from './ar.json';

export function applyDocumentLocale(locale: 'en' | 'ar') {
  document.documentElement.lang = locale;
  document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
}

const storedLocale =
  typeof window !== 'undefined'
    ? (window.localStorage.getItem('ecovision.locale') as 'en' | 'ar' | null)
    : null;

const initialLocale: 'en' | 'ar' =
  storedLocale === 'ar' || storedLocale === 'en' ? storedLocale : env.defaultLocale;

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ar: { translation: ar },
  },
  lng: initialLocale,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

if (typeof document !== 'undefined') {
  applyDocumentLocale(initialLocale);
}

export default i18n;
