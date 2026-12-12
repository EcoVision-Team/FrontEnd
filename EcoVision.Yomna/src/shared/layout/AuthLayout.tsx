import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { PreferenceSwitches } from '../ui/PreferenceSwitches'
import { useUiStore } from '../lib/uiPreferences'
import logo from '../../assets/auth/logo.png'
import smokeLight from '../../assets/auth/smoke-light.png'
import smokeDark from '../../assets/auth/smoke-dark.png'

function LightDivider() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-y-0 start-0 hidden w-0 md:block"
    >
      {/* توهج ناحية اللوجو: بيدوب بالتدريج لحد ما يختفي */}
      <div
        className="absolute inset-y-0 end-0 w-10 rtl:-scale-x-100"
        style={{
          background:
            'linear-gradient(to right, rgb(255 255 255 / 0) 0%, rgb(255 255 255 / 0.04) 35%, rgb(255 255 255 / 0.12) 65%, rgb(255 255 255 / 0.22) 100%)',
        }}
      />

      {/* توهج خفيف ناحية الفورم */}
      <div
        className="absolute inset-y-0 start-0 w-4 rtl:-scale-x-100"
        style={{
          background:
            'linear-gradient(to right, rgb(255 255 255 / 0.12) 0%, rgb(255 255 255 / 0) 100%)',
        }}
      />

      {/* الخط نفسه */}
      <div
        className="absolute inset-y-0 start-0 w-px"
        style={{ background: 'var(--divider-line)' }}
      />
    </div>
  )
}

type Props = {
  overline?: string
  title: string
  subtitle?: string
  footer?: ReactNode
  offsetTop?: string
  children: ReactNode
}

export function AuthLayout({
  overline,
  title,
  subtitle,
  footer,
  offsetTop,
  children,
}: Props) {
  const { t } = useTranslation()
  const theme = useUiStore((s) => s.theme)
  const isLight = theme === 'light'

  const smokeImage = isLight ? smokeLight : smokeDark

  return (
    <main
      className="relative grid min-h-dvh overflow-hidden md:grid-cols-[3fr_4fr]"
      style={{ backgroundColor: 'var(--smoke-base)' }}
    >
      <img
        src={smokeImage}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover"
        style={{
          opacity: isLight ? 0.95 : 0.8,
          mixBlendMode: isLight ? 'screen' : 'normal',
          filter: isLight ? 'contrast(1.5) brightness(1.2)' : undefined,
        }}
      />

      {!isLight && (
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-br from-brand/10 via-transparent to-brand/5"
        />
      )}

      {/* اللوجو: من التابلت وطالع */}
      <section className="relative hidden flex-col items-center justify-center gap-4 md:flex">
        <img src={logo} alt="" className="w-[72%] max-w-lg" />
        <span className="font-brand text-3xl tracking-wide text-wordmark lg:text-4xl">
          ECOVISION
        </span>
      </section>

      {/* لوحة الفورم */}
      <section
        className={`relative flex items-center justify-center bg-linear-to-r from-panel-from to-panel-to px-5 pb-8 pt-24 sm:px-8 xl:py-8 ${
          isLight ? '' : 'md:border-s md:border-line/50'
        }`}
      >
        {isLight && <LightDivider />}

        <div className="absolute start-4 top-4 sm:start-8 sm:top-8">
          <PreferenceSwitches />
        </div>

        <div className="absolute end-4 top-4 text-start text-xs leading-4 sm:end-8 sm:top-8">
          <p className="text-muted">{t('common.needHelp')}</p>
          <a
            href="mailto:support@ecovision.example"
            className="text-brand hover:underline"
          >
            {t('common.contactSupport')}
          </a>
        </div>

        <div
          className="w-full max-w-[30rem] space-y-6"
          style={{ marginTop: offsetTop }}
        >
          {/* لوجو صغير للموبايل بس (العمود الشمال مخفي تحت 768px) */}
          <div className="flex items-center gap-3 md:hidden">
            <img src={logo} alt="" className="h-12 w-auto" />
            <span className="font-brand text-2xl tracking-wide text-wordmark">
              ECOVISION
            </span>
          </div>

          <header className="space-y-1">
            {overline && (
              <p className="text-[10px] font-medium uppercase leading-[15px] tracking-wider text-brand">
                {overline}
              </p>
            )}

            <h1 className="text-2xl font-semibold leading-8 text-ink">
              {title}
            </h1>

            {subtitle && (
              <p className="text-[13px] leading-[19px] text-muted">
                {subtitle}
              </p>
            )}
          </header>

          {children}

          {footer && (
            <p className="border-t border-line pt-4 text-center text-xs text-muted">
              {footer}
            </p>
          )}
        </div>
      </section>
    </main>
  )
}