import { Globe, Moon, Sun } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useUiStore } from '../lib/uiPreferences'

const base =
  'inline-flex h-8 w-8 items-center justify-center rounded-control border border-line bg-raised text-xs text-ink transition hover:bg-line'

export function PreferenceSwitches() {
  const { t } = useTranslation()
  const theme = useUiStore((s) => s.theme)
  const locale = useUiStore((s) => s.locale)
  const toggleTheme = useUiStore((s) => s.toggleTheme)
  const setLocale = useUiStore((s) => s.setLocale)

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        className={base}
        aria-label={t('ui.switchLanguage')}
        title={t('ui.switchLanguage')}
        onClick={() => setLocale(locale === 'ar' ? 'en' : 'ar')}
      >
        <Globe size={16} aria-hidden />
      </button>

      <button
        type="button"
        className={base}
        aria-label={theme === 'dark' ? t('ui.switchToLight') : t('ui.switchToDark')}
        onClick={toggleTheme}
      >
        {theme === 'dark' ? <Sun size={16} aria-hidden /> : <Moon size={16} aria-hidden />}
      </button>
    </div>
  )
}