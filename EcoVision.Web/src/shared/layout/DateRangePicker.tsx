import { Calendar, ChevronDown } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { cn } from '@/shared/lib/utils';

export interface DatePreset {
  id: string;
  label: string;
  from: string;
  to: string;
}

export const DATE_PRESETS: DatePreset[] = [
  { id: 'week', label: '16 – 22 Nov 2026', from: '2026-11-16', to: '2026-11-22' },
  { id: 'month', label: '01 – 22 Nov 2026', from: '2026-11-01', to: '2026-11-22' },
  { id: 'q4', label: '01 Oct – 22 Nov 2026', from: '2026-10-01', to: '2026-11-22' },
];

export function DateRangePicker({
  defaultPreset = 'week',
  className,
}: {
  defaultPreset?: 'week' | 'month' | 'q4';
  className?: string;
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const fromParam = searchParams.get('from');
  const toParam = searchParams.get('to');

  const activePreset =
    DATE_PRESETS.find((p) => p.from === fromParam && p.to === toParam) ??
    DATE_PRESETS.find((p) => p.id === defaultPreset) ??
    DATE_PRESETS[0];

  function handleChange(presetId: string) {
    const chosen = DATE_PRESETS.find((p) => p.id === presetId);
    if (!chosen) return;
    const next = new URLSearchParams(searchParams);
    next.set('from', chosen.from);
    next.set('to', chosen.to);
    setSearchParams(next, { replace: true });
  }

  return (
    <div className={cn('relative inline-flex items-center', className)}>
      <Calendar
        className="pointer-events-none absolute start-3 h-4 w-4 text-content-secondary"
        aria-hidden="true"
      />
      <select
        aria-label="Date range"
        value={activePreset.id}
        onChange={(e) => handleChange(e.target.value)}
        className="h-10 appearance-none rounded-control border border-border bg-surface-raised ps-9 pe-9 text-[13px] font-medium text-content-primary focus:border-action-focus focus:outline-none"
      >
        {DATE_PRESETS.map((preset) => (
          <option key={preset.id} value={preset.id}>
            {preset.label}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute end-3 h-4 w-4 text-content-secondary"
        aria-hidden="true"
      />
    </div>
  );
}
