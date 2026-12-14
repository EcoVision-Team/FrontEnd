import { cn } from '@/shared/lib/utils';

export type StatusTone = 'success' | 'warning' | 'error';

export interface StatusBadgeProps {
  tone: StatusTone;
  label: string;
  className?: string;
}

const toneClasses: Record<StatusTone, { container: string; dot: string }> = {
  success: {
    container:
      'bg-status-success-surface text-status-on-success-surface border-transparent',
    dot: 'bg-status-success',
  },
  warning: {
    container:
      'bg-data-electricity/15 text-status-warning border-data-electricity/30',
    dot: 'bg-data-electricity',
  },
  error: {
    container: 'bg-status-error/15 text-status-error border-status-error/30',
    dot: 'bg-status-error',
  },
};

export function StatusBadge({ tone, label, className }: StatusBadgeProps) {
  const styles = toneClasses[tone];
  return (
    <span
      className={cn(
        'inline-flex h-7 items-center gap-2 rounded-pill border px-3 text-[11px] font-semibold uppercase tracking-wide',
        styles.container,
        className,
      )}
    >
      <span
        className={cn('h-2 w-2 shrink-0 rounded-full', styles.dot)}
        aria-hidden="true"
      />
      <span>{label}</span>
    </span>
  );
}
