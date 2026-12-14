import * as React from 'react';
import { useTranslation } from 'react-i18next';
import {
  CategoryTrendCard,
  GrafanaPanel,
  ScopeTabs,
  TotalFootprintCard,
  useAnalyticsQuery,
  type AnalyticsTab,
} from '@/features/analytics';
import { usePreferencesStore } from '@/shared/hooks/usePreferencesStore';
import { DateRangePicker } from '@/shared/layout/DateRangePicker';
import { formatNumber } from '@/shared/lib/utils';
import { Card, CardContent, CardHeader, CardTitle, Skeleton, StatCard } from '@/shared/ui';

export function AnalyticsPage() {
  const { t } = useTranslation();
  const locale = usePreferencesStore((s) => s.locale);
  const [activeTab, setActiveTab] = React.useState<AnalyticsTab>('month');
  const periodParam = activeTab === 'scopes' ? 'month' : activeTab;
  const query = useAnalyticsQuery(periodParam);

  const analytics = query.data?.analytics;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-semibold leading-[41px] text-content-primary">
            {t('analytics.title')}
          </h1>
          <p className="text-sm text-content-secondary">{t('analytics.subtitle')}</p>
        </div>
        <DateRangePicker defaultPreset="month" />
      </div>

      <div>
        <ScopeTabs activeTab={activeTab} onChange={setActiveTab} />
      </div>

      {query.isLoading || !analytics ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Skeleton className="h-[260px]" />
          <Skeleton className="h-[260px]" />
          <Skeleton className="h-[260px]" />
          <Skeleton className="h-[260px]" />
        </div>
      ) : activeTab === 'scopes' ? (
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <StatCard
              label={t('analytics.euiLabel')}
              value={formatNumber(analytics.intensity.euiKwhPerM2, locale)}
              unit="kWh / m²"
              comparison="Based on establishment floor area"
              dotColorClass="bg-data-electricity"
            />
            <StatCard
              label={t('analytics.occupantIntensity')}
              value={formatNumber(analytics.intensity.kgCo2ePerOccupant, locale)}
              unit="kg CO2e / occupant"
              comparison="Normalized per campus occupant"
              dotColorClass="bg-data-carbon"
            />
            <StatCard
              label={t('analytics.scopeComparison')}
              value={`${analytics.intensity.scope2Percent}%`}
              unit="Scope 2"
              comparison={`${analytics.intensity.scope3Percent}% Scope 3 (water, food, smoke)`}
              dotColorClass="bg-data-water"
            />
          </div>

          <Card>
            <CardHeader>
              <CardTitle>{t('analytics.scopeComparison')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex h-5 w-full overflow-hidden rounded-pill bg-surface-raised">
                <div
                  className="bg-data-electricity"
                  style={{ width: `${analytics.intensity.scope2Percent}%` }}
                  title={`Scope 2: ${analytics.intensity.scope2Percent}%`}
                />
                <div
                  className="bg-data-water"
                  style={{ width: `${analytics.intensity.scope3Percent}%` }}
                  title={`Scope 3: ${analytics.intensity.scope3Percent}%`}
                />
              </div>
              <div className="flex flex-wrap items-center gap-6 text-xs text-content-secondary">
                <span className="inline-flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-data-electricity" />
                  Scope 2 (Electricity): {analytics.intensity.scope2Percent}%
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-data-water" />
                  Scope 3 (Water, Food, Smoke): {analytics.intensity.scope3Percent}%
                </span>
              </div>
            </CardContent>
          </Card>

          <GrafanaPanel
            uid="ecovision-scopes"
            slug="campus-carbon-overview"
            panelId={1}
            title="Scope 2 vs Scope 3 Intensity & Benchmarks"
          />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <CategoryTrendCard
              title="Electricity"
              subtitle={`${formatNumber(analytics.electricity.totalKwh, locale)} kWh`}
              value={analytics.electricity.totalKgCo2e}
              unit="kg CO2e"
              dotColorClass="bg-data-electricity"
              strokeVar="var(--data-electricity)"
              series={analytics.electricity.series}
              locale={locale}
            />
            <CategoryTrendCard
              title="Water"
              subtitle={`${formatNumber(analytics.water.totalM3, locale)} m³`}
              value={analytics.water.totalKgCo2e}
              unit="kg CO2e"
              dotColorClass="bg-data-water"
              strokeVar="var(--data-water)"
              series={analytics.water.series}
              locale={locale}
            />
            <CategoryTrendCard
              title="Food"
              subtitle={t('analytics.aiFood')}
              value={analytics.food.totalKgCo2e}
              unit="kg CO2e"
              dotColorClass="bg-data-food"
              strokeVar="var(--data-food)"
              series={analytics.food.series}
              locale={locale}
            />
            <CategoryTrendCard
              title="Smoking"
              subtitle={t('analytics.aiSmoke')}
              value={analytics.smoke.totalKgCo2e}
              unit="kg CO2e"
              dotColorClass="bg-data-smoke"
              strokeVar="var(--data-smoke)"
              series={analytics.smoke.series}
              locale={locale}
            />
          </div>

          <TotalFootprintCard
            totalTCo2e={analytics.totalFootprintTCo2e}
            deltaPercent={analytics.deltaVsPreviousPercent}
            locale={locale}
          />
        </>
      )}

      <p className="text-[11px] uppercase tracking-wider text-content-secondary">
        CHECK YOUR READINGS.
      </p>
    </div>
  );
}
