import { create } from 'zustand';
import i18n, { applyDocumentLocale } from '@/shared/i18n';
import type { Locale, ThemeMode } from '@/shared/types';
import { env } from '@/shared/config/env';

const THEME_KEY = 'ecovision.theme';
const LOCALE_KEY = 'ecovision.locale';
const CAMERA_KEY = 'ecovision.camera_module';
const WATER_KEY = 'ecovision.water_module';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'dark';
  const stored = window.localStorage.getItem(THEME_KEY);
  if (stored === 'dark' || stored === 'light') return stored;
  return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') return env.defaultLocale;
  const stored = window.localStorage.getItem(LOCALE_KEY);
  return stored === 'ar' || stored === 'en' ? stored : env.defaultLocale;
}

function getInitialBool(key: string, fallback: boolean): boolean {
  if (typeof window === 'undefined') return fallback;
  const stored = window.localStorage.getItem(key);
  if (stored === 'true') return true;
  if (stored === 'false') return false;
  return fallback;
}

export function applyDocumentTheme(theme: ThemeMode) {
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', theme);
  }
}

interface PreferencesState {
  theme: ThemeMode;
  locale: Locale;
  cameraModuleEnabled: boolean;
  waterModuleEnabled: boolean;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  setCameraModuleEnabled: (enabled: boolean) => void;
  setWaterModuleEnabled: (enabled: boolean) => void;
}

const initialTheme = getInitialTheme();
applyDocumentTheme(initialTheme);

export const usePreferencesStore = create<PreferencesState>((set, get) => ({
  theme: initialTheme,
  locale: getInitialLocale(),
  cameraModuleEnabled: getInitialBool(CAMERA_KEY, env.enableCameraModule),
  waterModuleEnabled: getInitialBool(WATER_KEY, env.enableWaterModule),

  setTheme: (theme) => {
    window.localStorage.setItem(THEME_KEY, theme);
    applyDocumentTheme(theme);
    set({ theme });
  },

  toggleTheme: () => {
    const next: ThemeMode = get().theme === 'dark' ? 'light' : 'dark';
    get().setTheme(next);
  },

  setLocale: (locale) => {
    window.localStorage.setItem(LOCALE_KEY, locale);
    applyDocumentLocale(locale);
    void i18n.changeLanguage(locale);
    set({ locale });
  },

  toggleLocale: () => {
    const next: Locale = get().locale === 'en' ? 'ar' : 'en';
    get().setLocale(next);
  },

  setCameraModuleEnabled: (enabled) => {
    window.localStorage.setItem(CAMERA_KEY, String(enabled));
    set({ cameraModuleEnabled: enabled });
  },

  setWaterModuleEnabled: (enabled) => {
    window.localStorage.setItem(WATER_KEY, String(enabled));
    set({ waterModuleEnabled: enabled });
  },
}));
