import { useUiStore } from '../lib/uiPreferences'
import smokeLight from '../../assets/auth/smoke-light.png'
import smokeDark from '../../assets/auth/smoke-dark.png'

export function SmokeBackground() {
  const theme = useUiStore((s) => s.theme)
  const isLight = theme === 'light'
  const smokeImage = isLight ? smokeLight : smokeDark

  return (
    <>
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
    </>
  )
}