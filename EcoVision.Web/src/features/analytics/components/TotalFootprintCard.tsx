import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { formatNumber } from '@/shared/lib/utils';

export function TotalFootprintCard({
  totalTCo2e,
  deltaPercent,
  locale,
}: {
  totalTCo2e: number;
  deltaPercent: number;
  locale: string;
}) {
  const { t } = useTranslation();
  const isImproved = deltaPercent <= 0;

  return (
    <div className="rounded-card border border-border bg-surface-card p-5">
      <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-content-secondary">
        {t('analytics.totalFootprint')}
      </span>
      <div className="mt-2 flex items-baseline gap-2">
        <span className="text-[32px] font-semibold leading-10 text-content-primary">
          {formatNumber(totalTCo2e, locale, { minimumFractionDigits: 2 })}
        </span>
        <span className="text-sm font-medium text-content-secondary">t CO2e</span>
      </div>
      <div
        className={`mt-2 inline-flex items-center gap-1 text-xs font-medium ${
          isImproved ? 'text-status-success' : 'text-status-error'
        }`}
      >
        {isImproved ? (
          <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        <span>{t('analytics.vsPrevious', { percent: Math.abs(deltaPercent) })}</span>
      </div>
    </div>
  );
}
