import { SmokeBackground } from '../shared/ui/SmokeBackground'
import logo from '../assets/auth/logo.png'

export default function CoverPage() {
  return (
    <main
      className="relative flex min-h-dvh flex-col items-center justify-center gap-4 overflow-hidden px-6"
      style={{ backgroundColor: 'var(--smoke-base)' }}
    >
      <SmokeBackground />

      <img src={logo} alt="" className="relative w-[min(30vw,26rem)] min-w-48" />
      <span className="relative font-brand text-[clamp(1.75rem,3.2vw,3rem)] tracking-wide text-wordmark">
        ECOVISION
      </span>
    </main>
  )
}