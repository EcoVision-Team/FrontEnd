import * as React from 'react';
import { Languages, Moon, Sun } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { usePreferencesStore } from '@/shared/hooks/usePreferencesStore';

export function AuthLayout({
  children,
  wide = false,
}: {
  children: React.ReactNode;
  wide?: boolean;
}) {
  const { t } = useTranslation();
  const { theme, toggleTheme, locale, toggleLocale } = usePreferencesStore();

  return (
    <div className="ecovision-shell-bg relative grid min-h-screen grid-cols-1 overflow-hidden lg:grid-cols-[43fr_57fr]">
      {/* Atmospheric smoke layer */}
      <img
        src="/assets/smoke-texture.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 h-full w-full object-cover opacity-20 dark:opacity-70"
      />

      {/* Left Brand Panel */}
      <div className="relative z-10 hidden flex-col items-center justify-center px-8 py-12 lg:flex">
        <div className="flex flex-col items-center">
          <img
            src="/assets/ecovision-logo.png"
            alt="EcoVision logo"
            className="h-[360px] w-[380px] object-contain opacity-90 xl:h-[460px] xl:w-[480px]"
          />
          <p className="mt-4 text-center font-display text-[44px] leading-[1.1] tracking-wide text-[#0d8c81] xl:text-[50px]">
            ECOVISION
          </p>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="ecovision-auth-panel-bg relative z-10 flex min-h-screen flex-col justify-between px-6 py-8 backdrop-blur-sm sm:px-12 lg:px-16">
        {/* Top utility row */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 lg:hidden">
            <img
              src="/assets/ecovision-logo.png"
              alt="EcoVision logo"
              className="h-10 w-10 object-contain"
            />
            <span className="font-display text-lg text-[#0d8c81]">ECOVISION</span>
          </div>

          <div className="ms-auto flex items-center gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-control border border-border bg-surface-card/80 text-content-primary hover:bg-surface-raised"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-data-electricity" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
            <button
              type="button"
              onClick={toggleLocale}
              className="flex h-9 items-center gap-1.5 rounded-control border border-border bg-surface-card/80 px-2.5 text-xs font-semibold text-content-primary hover:bg-surface-raised"
              aria-label="Toggle language"
            >
              <Languages className="h-3.5 w-3.5 text-action-primary" />
              <span>{locale === 'en' ? 'AR' : 'EN'}</span>
            </button>
            <div className="text-end text-xs leading-tight">
              <p className="text-content-secondary">{t('common.needHelp')}</p>
              <a
                href="mailto:support@ecovision.edu"
                className="font-medium text-action-primary hover:underline"
              >
                {t('common.contactSupport')}
              </a>
            </div>
          </div>
        </div>

        {/* Form body */}
        <div
          className={`mx-auto my-auto w-full py-8 ${
            wide ? 'max-w-[564px]' : 'max-w-[480px]'
          }`}
        >
          {children}
        </div>

        <div className="h-4" />
      </div>
    </div>
  );
}
