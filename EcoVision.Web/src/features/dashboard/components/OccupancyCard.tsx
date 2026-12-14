import { useTranslation } from 'react-i18next';
import { formatNumber } from '@/shared/lib/utils';
import type { DashboardSummary } from '@/shared/types';

export function OccupancyCard({
  occupancy,
  locale,
}: {
  occupancy: DashboardSummary['occupancy'];
  locale: string;
}) {
  const { t } = useTranslation();
  const clamped = Math.min(Math.max(occupancy.percentOccupied, 0), 100);

  return (
    <div className="rounded-card border border-border-control bg-surface-card p-5">
      <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-content-secondary">
        {t('dashboard.peopleInFloor')}
      </span>
      <div className="mt-2 flex items-baseline gap-2">
        <span className="text-[30px] font-semibold leading-[38px] text-content-primary">
          {formatNumber(occupancy.peopleInFloor, locale)}
        </span>
        <span className="text-xs text-content-secondary">
          {t('dashboard.peopleUnit')}
        </span>
      </div>
      <p className="mt-2 text-xs text-content-secondary">
        {t('dashboard.occupied', { percent: clamped })}
      </p>
      <div className="mt-4 h-3 w-full overflow-hidden rounded-compact bg-surface-raised">
        <div
          className="h-full rounded-compact bg-action-primary transition-all"
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
