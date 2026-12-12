import type { ComponentProps, ReactNode } from 'react'

type Props = Omit<ComponentProps<'input'>, 'type'> & { label: ReactNode }

export function Checkbox({ label, className = '', ...rest }: Props) {
  return (
    <label className="flex items-center gap-2 text-xs text-muted">
      <input type="checkbox" className={`size-4 accent-brand ${className}`} {...rest} />
      {label}
    </label>
  )
}