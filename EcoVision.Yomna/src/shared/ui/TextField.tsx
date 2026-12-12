import { useId, useState, type ComponentProps } from 'react'
import { useTranslation } from 'react-i18next'

type Props = ComponentProps<'input'> & {
  label: string
  helperText?: string
  error?: string
}

export function TextField({ label, helperText, error, type, id, className = '', ...rest }: Props) {
  const { t } = useTranslation()
  const autoId = useId()
  const inputId = id ?? autoId
  const descId = `${inputId}-desc`
  const [show, setShow] = useState(false)
  const isPassword = type === 'password'

  return (
    <div className="space-y-2">
      <label htmlFor={inputId} className="block text-[13px] font-medium leading-[19px] text-ink">
        {label}
      </label>

      <div className="relative">
        <input
          id={inputId}
          type={isPassword && show ? 'text' : type}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || helperText ? descId : undefined}
          className={`h-10 w-full rounded-control border bg-field px-3 text-[13px] text-ink placeholder:text-muted focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand ${
            error ? 'border-danger' : 'border-line-control'
          } ${isPassword ? 'pe-14' : ''} ${className}`}
          {...rest}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            className="absolute inset-y-0 end-3 text-xs text-muted hover:text-ink"
          >
            {show ? t('common.hide') : t('common.show')}
          </button>
        )}
      </div>

      {(error || helperText) && (
        <p id={descId} className={`text-xs ${error ? 'text-danger' : 'text-muted'}`}>
          {error ?? helperText}
        </p>
      )}
    </div>
  )
}