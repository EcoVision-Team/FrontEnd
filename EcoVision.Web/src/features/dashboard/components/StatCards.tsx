import { Droplets, Zap } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { formatNumber } from '@/shared/lib/utils';
import type { DashboardSummary } from '@/shared/types';

export function StatCards({
  summary,
  locale,
}: {
  summary: DashboardSummary;
  locale: string;
}) {
  const { t } = useTranslation();

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {/* Total Carbon Footprint spanning 2 columns */}
      <div className="flex flex-col justify-between gap-4 rounded-card border border-border-control bg-surface-card p-5 sm:col-span-2">
        <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-content-secondary">
          {t('dashboard.totalFootprint')}
        </span>
        <div className="flex flex-wrap items-end justify-between gap-2">
          <span className="text-2xl font-semibold leading-8 text-data-carbon">
            {formatNumber(summary.totalCarbonKgCo2e, locale)} kg CO2e
          </span>
          <span className="text-xs text-content-secondary">
            {t('dashboard.lowerThanYesterday', { percent: summary.totalDeltaPercent })}
          </span>
        </div>
      </div>

      {/* Electricity */}
      <div className="flex flex-col justify-between gap-4 rounded-card border border-border-control bg-surface-card p-5">
        <div className="flex items-start justify-between">
          <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-content-secondary">
            {t('dashboard.electricity')}
          </span>
          <Zap className="h-[18px] w-[18px] text-data-electricity" aria-hidden="true" />
        </div>
        <div className="flex flex-wrap items-end justify-between gap-2">
          <span className="text-2xl font-semibold leading-8 text-data-electricity">
            {formatNumber(summary.electricityKgCo2e, locale)} kg CO2e
          </span>
          <span className="text-[11px] text-content-secondary">
            {t('dashboard.lowerThanYesterday', { percent: summary.electricityDeltaPercent })}
          </span>
        </div>
      </div>

      {/* Water */}
      <div className="flex flex-col justify-between gap-4 rounded-card border border-border-control bg-surface-card p-5">
        <div className="flex items-start justify-between">
          <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-content-secondary">
            {t('dashboard.water')}
          </span>
          <Droplets className="h-[18px] w-[18px] text-data-water" aria-hidden="true" />
        </div>
        <div className="flex flex-wrap items-end justify-between gap-2">
          <span className="text-2xl font-semibold leading-8 text-data-water">
            {formatNumber(summary.waterKgCo2e, locale)} kg CO2e
          </span>
          <span className="text-[11px] text-content-secondary">
            {t('dashboard.lowerThanYesterday', { percent: summary.waterDeltaPercent })}
          </span>
        </div>
      </div>

      {/* Smoke */}
      <div className="flex flex-col justify-between gap-4 rounded-card border border-border-control bg-surface-card p-5">
        <div className="flex items-start justify-between">
          <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-content-secondary">
            {t('dashboard.smoke')}
          </span>
          <img
            src="/assets/smoke-icon.svg"
            alt=""
            width={18}
            height={18}
            className="h-[18px] w-[18px] opacity-80"
          />
        </div>
        <div className="flex flex-wrap items-end justify-between gap-2">
          <span className="text-2xl font-semibold leading-8 text-data-smoke">
            {formatNumber(summary.smokeKgCo2e, locale)} kg CO2e
          </span>
          <span className="text-[11px] text-content-secondary">
            {t('dashboard.lowerThanYesterday', { percent: summary.smokeDeltaPercent })}
          </span>
        </div>
      </div>

      {/* Food */}
      <div className="flex flex-col justify-between gap-4 rounded-card border border-border-control bg-surface-card p-5">
        <div className="flex items-start justify-between">
          <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-content-secondary">
            {t('dashboard.food')}
          </span>
          <img
            src="/assets/food-icon.svg"
            alt=""
            width={18}
            height={18}
            className="h-[18px] w-[18px]"
          />
        </div>
        <div className="flex flex-wrap items-end justify-between gap-2">
          <span className="text-2xl font-semibold leading-8 text-data-food">
            {formatNumber(summary.foodKgCo2e, locale)} kg CO2e
          </span>
          <span className="text-[11px] text-content-secondary">
            {t('dashboard.lowerThanYesterday', { percent: summary.foodDeltaPercent })}
          </span>
        </div>
      </div>
    </div>
  );
}
