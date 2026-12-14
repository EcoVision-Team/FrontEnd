import { useTranslation } from 'react-i18next';
import {
  DailyWaterChart,
  useWaterEntriesQuery,
  WaterEntriesTable,
  WaterEntryForm,
} from '@/features/water';
import { MonthlyBillForm, useUtilityBillsQuery } from '@/features/electricity';
import { usePreferencesStore } from '@/shared/hooks/usePreferencesStore';
import { DateRangePicker } from '@/shared/layout/DateRangePicker';
import { formatNumber } from '@/shared/lib/utils';
import { StatCard } from '@/shared/ui';

export function WaterPage() {
  const { t } = useTranslation();
  const locale = usePreferencesStore((s) => s.locale);
  const waterQuery = useWaterEntriesQuery();
  const billsQuery = useUtilityBillsQuery();

  const entries = waterQuery.data?.items ?? [];
  const weekEntries = entries.slice(0, 7);
  const weeklyM3 = weekEntries.reduce((sum, e) => sum + e.cubicMeters, 0);
  const dailyAvg = weekEntries.length ? weeklyM3 / weekEntries.length : 0;
  const weeklyCo2 = weekEntries.reduce((sum, e) => sum + e.kgCo2e, 0);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-semibold leading-[41px] text-content-primary">
            {t('water.title')}
          </h1>
          <p className="text-sm text-content-secondary">{t('water.subtitle')}</p>
        </div>
        <DateRangePicker defaultPreset="week" />
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <StatCard
          label={t('water.dailyAverage')}
          value={formatNumber(Number(dailyAvg.toFixed(1)), locale)}
          unit="m³ / day"
          comparison={`${weekEntries.length} daily entries this week`}
          dotColorClass="bg-data-water"
        />
        <StatCard
          label={t('water.weeklyUse')}
          value={formatNumber(weeklyM3, locale)}
          unit="m³"
          comparison="↓ 6.2% vs last week"
          comparisonTone="positive"
          dotColorClass="bg-data-water"
        />
        <StatCard
          label={t('water.emissions')}
          value={formatNumber(Number(weeklyCo2.toFixed(2)), locale, {
            minimumFractionDigits: 2,
          })}
          unit="kg CO2e"
          comparison="Based on this week’s consumption"
          dotColorClass="bg-data-water"
        />
      </div>

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[1.8fr_1fr]">
        <DailyWaterChart
          entries={entries}
          locale={locale}
          isLoading={waterQuery.isLoading}
        />
        <WaterEntryForm />
      </div>

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[1.8fr_1fr]">
        <WaterEntriesTable
          entries={entries}
          locale={locale}
          isLoading={waterQuery.isLoading}
        />
        <MonthlyBillForm
          bills={billsQuery.data?.items ?? []}
          locale={locale}
          utility="water"
        />
      </div>

      <p className="text-[11px] text-content-secondary">
        {t('common.previewDisclaimer')}
      </p>
    </div>
  );
}
