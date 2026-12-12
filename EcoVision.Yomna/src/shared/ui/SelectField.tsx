import { useId, type ComponentProps } from 'react'
import { ChevronDown } from 'lucide-react'

type Props = ComponentProps<'select'> & {
  label: string
  error?: string
}

export function SelectField({ label, error, id, className = '', children, ...rest }: Props) {
  const autoId = useId()
  const selectId = id ?? autoId
  const descId = `${selectId}-desc`

  return (
    <div className="space-y-2">
      <label htmlFor={selectId} className="block text-[13px] font-medium leading-[19px] text-ink">
        {label}
      </label>

      <div className="relative">
        <select
          id={selectId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? descId : undefined}
          className={`h-10 w-full appearance-none rounded-control border bg-field px-3 pe-10 text-[13px] text-ink focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand ${
            error ? 'border-danger' : 'border-line-control'
          } ${className}`}
          {...rest}
        >
          {children}
        </select>

        <ChevronDown
          size={16}
          aria-hidden
          className="pointer-events-none absolute inset-y-0 end-3 my-auto text-muted"
        />
      </div>

      {error && (
        <p id={descId} className="text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  )
}