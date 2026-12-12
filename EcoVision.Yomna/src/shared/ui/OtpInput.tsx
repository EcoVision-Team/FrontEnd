import { useRef, type ClipboardEvent, type KeyboardEvent } from 'react'

type Props = {
  label: string
  value: string
  onChange: (value: string) => void
  length?: number
  error?: string
}

export function OtpInput({ label, value, onChange, length = 5, error }: Props) {
  const refs = useRef<(HTMLInputElement | null)[]>([])

  const focus = (i: number) => {
    const index = Math.min(Math.max(i, 0), length - 1)
    refs.current[index]?.focus()
  }

  const handleChange = (i: number, raw: string) => {
    const digit = raw.replace(/\D/g, '').slice(-1)
    if (!digit) return
    const pos = Math.min(i, value.length)
    onChange((value.slice(0, pos) + digit + value.slice(pos + 1)).slice(0, length))
    focus(pos + 1)
  }

  const handleKeyDown = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      e.preventDefault()
      const index = value[i] ? i : Math.min(i, value.length) - 1
      if (index < 0) return
      onChange(value.slice(0, index) + value.slice(index + 1))
      focus(index)
    } else if (e.key === 'ArrowLeft') {
      focus(i - 1)
    } else if (e.key === 'ArrowRight') {
      focus(i + 1)
    }
  }

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault()
    const text = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length)
    onChange(text)
    focus(text.length)
  }

  return (
    <div className="space-y-2" role="group" aria-label={label}>
      <p className="text-[13px] font-medium leading-[19px] text-ink">{label}</p>

      <div
        dir="ltr"
        className={`flex h-10 items-center justify-center gap-3 rounded-control border bg-field ${
          error ? 'border-danger' : 'border-line-control'
        }`}
      >
        {Array.from({ length }, (_, i) => (
          <input
            key={i}
            ref={(el) => {
              refs.current[i] = el
            }}
            value={value[i] ?? ''}
            inputMode="numeric"
            autoComplete={i === 0 ? 'one-time-code' : 'off'}
            aria-label={`${label} ${i + 1}`}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            onPaste={handlePaste}
            onFocus={(e) => e.target.select()}
            className="h-7 w-8 border-0 border-b-2 border-line-control bg-transparent text-center text-base text-ink focus:border-brand focus:outline-none"
          />
        ))}
      </div>

      {error && <p className="text-xs text-danger">{error}</p>}
    </div>
  )
}