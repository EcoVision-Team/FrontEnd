import * as React from 'react';
import { cn } from '@/shared/lib/utils';

export interface StatCardProps {
  label: string;
  value: string | number;
  unit?: string;
  comparison?: string;
  comparisonTone?: 'neutral' | 'positive' | 'negative';
  dotColorClass?: string;
  icon?: React.ReactNode;
  valueColorClass?: string;
  className?: string;
}

export function StatCard({
  label,
  value,
  unit,
  comparison,
  comparisonTone = 'neutral',
  dotColorClass,
  icon,
  valueColorClass = 'text-content-primary',
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        'relative flex min-h-[120px] flex-col justify-between rounded-card border border-border bg-surface-card p-5',
        className,
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-content-secondary">
          {label}
        </span>
        {icon ? (
          <span className="shrink-0">{icon}</span>
        ) : dotColorClass ? (
          <span
            className={cn('mt-0.5 h-2 w-2 shrink-0 rounded-full', dotColorClass)}
            aria-hidden="true"
          />
        ) : null}
      </div>

      <div className="mt-2 flex items-baseline gap-2">
        <span
          className={cn(
            'text-[30px] font-semibold leading-[38px] tracking-tight',
            valueColorClass,
          )}
        >
          {value}
        </span>
        {unit ? (
          <span className="text-[13px] font-medium text-content-secondary">
            {unit}
          </span>
        ) : null}
      </div>

      {comparison ? (
        <p
          className={cn(
            'mt-2 text-xs leading-[17px]',
            comparisonTone === 'positive'
              ? 'text-status-success'
              : comparisonTone === 'negative'
                ? 'text-status-error'
                : 'text-content-secondary',
          )}
        >
          {comparison}
        </p>
      ) : null}
    </div>
  );
}
