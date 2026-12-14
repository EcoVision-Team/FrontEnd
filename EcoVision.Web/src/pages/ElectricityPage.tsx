import { useTranslation } from 'react-i18next';
import {
  DailyUseChart,
  MeterReadingForm,
  MonthlyBillForm,
  ReadingsTable,
  useMeterReadingsQuery,
  useUtilityBillsQuery,
} from '@/features/electricity';
import { usePreferencesStore } from '@/shared/hooks/usePreferencesStore';
import { DateRangePicker } from '@/shared/layout/DateRangePicker';
import { formatNumber } from '@/shared/lib/utils';
import { StatCard } from '@/shared/ui';

export function ElectricityPage() {
  const { t } = useTranslation();
  const locale = usePreferencesStore((s) => s.locale);
  const readingsQuery = useMeterReadingsQuery();
  const billsQuery = useUtilityBillsQuery();

  const readings = readingsQuery.data?.items ?? [];
  const activeFactor = readingsQuery.data?.activeFactor ?? 0.447;
  const bills = billsQuery.data?.items ?? [];

  const latest = readings[0];
  const weekReadings = readings.slice(0, 7);
  const weekKwh = weekReadings.reduce((sum, r) => sum + r.deltaKwh, 0);
  const weekCo2 = weekReadings.reduce((sum, r) => sum + r.kgCo2e, 0);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-semibold leading-[41px] text-content-primary">
            {t('electricity.title')}
          </h1>
          <p className="text-sm text-content-secondary">{t('electricity.subtitle')}</p>
        </div>
        <DateRangePicker defaultPreset="week" />
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <StatCard
          label={t('electricity.todayConsumption')}
          value={formatNumber(latest?.deltaKwh ?? 0, locale)}
          unit="kWh"
          comparison="↑ 22.9% vs yesterday"
          dotColorClass="bg-data-electricity"
        />
        <StatCard
          label={t('electricity.thisWeek')}
          value={formatNumber(weekKwh, locale)}
          unit="kWh"
          comparison="↓ 8.6% vs last week"
          comparisonTone="positive"
          dotColorClass="bg-data-electricity"
        />
        <StatCard
          label={t('electricity.emissions')}
          value={formatNumber(Math.round(weekCo2), locale)}
          unit="kg CO2e"
          comparison={`This week · ${activeFactor} kg CO2e / kWh`}
          dotColorClass="bg-data-electricity"
        />
      </div>

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[1.8fr_1fr]">
        <DailyUseChart
          readings={readings}
          locale={locale}
          isLoading={readingsQuery.isLoading}
        />
        <MeterReadingForm latestReading={latest} locale={locale} />
      </div>

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[1.8fr_1fr]">
        <ReadingsTable
          readings={readings}
          locale={locale}
          isLoading={readingsQuery.isLoading}
        />
        <MonthlyBillForm bills={bills} locale={locale} />
      </div>

      <p className="text-[11px] uppercase tracking-wider text-content-secondary">
        REDUCE YOUR CONSUMPTION.
      </p>
    </div>
  );
}
