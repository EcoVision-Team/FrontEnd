import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useTranslation } from 'react-i18next';
import { formatNumber } from '@/shared/lib/utils';
import type { MeterReading } from '@/shared/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, Skeleton } from '@/shared/ui';

export function DailyUseChart({
  readings,
  locale,
  isLoading,
}: {
  readings: MeterReading[];
  locale: string;
  isLoading?: boolean;
}) {
  const { t } = useTranslation();

  const chartData = [...readings]
    .slice(0, 7)
    .reverse()
    .map((r) => {
      const d = new Date(r.date);
      const dayLabel = Number.isNaN(d.getTime())
        ? r.date
        : new Intl.DateTimeFormat(locale === 'ar' ? 'ar-EG' : 'en-GB', {
            weekday: 'short',
            day: 'numeric',
          }).format(d);
      return {
        label: dayLabel,
        deltaKwh: r.deltaKwh,
      };
    });

  return (
    <Card>
      <CardHeader className="flex-row items-start justify-between">
        <div>
          <CardTitle>{t('electricity.dailyChartTitle')}</CardTitle>
          <CardDescription>{t('electricity.dailyChartSubtitle')}</CardDescription>
        </div>
        <div className="flex items-center gap-2 text-xs text-content-secondary">
          <span className="h-2 w-2 rounded-full bg-data-electricity" aria-hidden="true" />
          <span>{t('electricity.legend')}</span>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <Skeleton className="h-[220px] w-full" />
        ) : (
          <div className="h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 8, left: -16, bottom: 0 }}>
                <CartesianGrid
                  vertical={false}
                  stroke="var(--border-subtle)"
                  strokeDasharray="0"
                />
                <XAxis
                  dataKey="label"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'var(--text-secondary)', fontSize: 11 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'var(--text-secondary)', fontSize: 11 }}
                />
                <Tooltip
                  cursor={{ fill: 'var(--surface-raised)', opacity: 0.45 }}
                  contentStyle={{
                    backgroundColor: 'var(--surface-raised)',
                    borderColor: 'var(--border-default)',
                    borderRadius: '10px',
                    color: 'var(--text-primary)',
                    fontSize: '12px',
                  }}
                  formatter={(value: number) => [
                    `${formatNumber(value, locale)} kWh`,
                    t('electricity.legend'),
                  ]}
                />
                <Bar dataKey="deltaKwh" radius={[6, 6, 0, 0]} maxBarSize={34}>
                  {chartData.map((_, idx) => (
                    <Cell
                      key={idx}
                      fill={
                        idx === chartData.length - 1
                          ? 'var(--data-electricity)'
                          : 'var(--data-electricity-series)'
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
