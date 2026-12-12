import type { ComponentProps } from 'react'

type Variant = 'primary' | 'secondary' | 'quiet'

type Props = ComponentProps<'button'> & { variant?: Variant }

const styles: Record<Variant, string> = {
  primary: 'bg-brand text-on-brand hover:bg-brand-hover disabled:bg-raised disabled:text-muted',
  secondary: 'bg-raised text-ink border border-line hover:bg-line disabled:text-muted',
  quiet: 'bg-transparent text-ink hover:bg-raised disabled:text-muted',
}

export function Button({ variant = 'primary', className = '', ...rest }: Props) {
  return (
    <button
      className={`inline-flex h-10 items-center justify-center gap-2 rounded-control px-4 text-[13px] font-medium transition disabled:cursor-not-allowed ${styles[variant]} ${className}`}
      {...rest}
    />
  )
}