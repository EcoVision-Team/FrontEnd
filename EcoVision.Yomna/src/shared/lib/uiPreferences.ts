import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import i18n from '../i18n'

export type Theme = 'light' | 'dark'
export type Locale = 'en' | 'ar'

type UiState = {
  theme: Theme
  locale: Locale
  toggleTheme: () => void
  setLocale: (locale: Locale) => void
}

// أول زيارة: بنتبع ثيم الجهاز
const systemTheme = (): Theme =>
  window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      theme: systemTheme(),
      locale: 'en',
      toggleTheme: () => set((s) => ({ theme: s.theme === 'dark' ? 'light' : 'dark' })),
      setLocale: (locale) => set({ locale }),
    }),
    { name: 'ecovision-ui' },
  ),
)

const apply = (s: UiState) => {
  const root = document.documentElement
  root.dataset.theme = s.theme
  root.lang = s.locale
  root.dir = s.locale === 'ar' ? 'rtl' : 'ltr'
  void i18n.changeLanguage(s.locale)
}

export function initUiPreferences() {
  apply(useUiStore.getState())
  useUiStore.subscribe(apply)
}