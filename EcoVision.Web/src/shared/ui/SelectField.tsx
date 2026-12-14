import * as React from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/shared/lib/utils';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectFieldProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: SelectOption[];
  helperText?: string;
  error?: string;
  selectSize?: 'md' | 'lg';
}

export const SelectField = React.forwardRef<HTMLSelectElement, SelectFieldProps>(
  (
    { label, options, helperText, error, id, className, selectSize = 'md', ...props },
    ref,
  ) => {
    const generatedId = React.useId();
    const selectId = id ?? generatedId;

    return (
      <div className="flex w-full flex-col gap-1.5">
        <label
          htmlFor={selectId}
          className="text-[13px] font-medium leading-[19px] text-content-primary"
        >
          {label}
        </label>
        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            aria-invalid={Boolean(error)}
            className={cn(
              'w-full appearance-none rounded-control border bg-surface-input px-3.5 pe-9 text-sm text-content-primary transition-colors focus:border-action-focus focus:outline-none',
              selectSize === 'lg' ? 'h-12 rounded-card' : 'h-[42px]',
              error
                ? 'border-status-error focus:border-status-error'
                : 'border-border-control',
              className,
            )}
            {...props}
          >
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute inset-y-0 end-3 my-auto h-4 w-4 text-content-secondary"
            aria-hidden="true"
          />
        </div>
        {error ? (
          <p className="text-xs leading-[17px] text-status-error" role="alert">
            {error}
          </p>
        ) : helperText ? (
          <p className="text-xs leading-[17px] text-content-secondary">
            {helperText}
          </p>
        ) : null}
      </div>
    );
  },
);

SelectField.displayName = 'SelectField';
