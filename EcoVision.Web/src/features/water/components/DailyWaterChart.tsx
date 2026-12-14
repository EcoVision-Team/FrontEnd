import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useTranslation } from 'react-i18next';
import { formatNumber } from '@/shared/lib/utils';
import type { WaterEntry } from '@/shared/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, Skeleton } from '@/shared/ui';

export function DailyWaterChart({
  entries,
  locale,
  isLoading,
}: {
  entries: WaterEntry[];
  locale: string;
  isLoading?: boolean;
}) {
  const { t } = useTranslation();

  const chartData = [...entries]
    .slice(0, 7)
    .reverse()
    .map((entry) => {
      const d = new Date(entry.date);
      const label = Number.isNaN(d.getTime())
        ? entry.date
        : new Intl.DateTimeFormat(locale === 'ar' ? 'ar-EG' : 'en-GB', {
            weekday: 'short',
            day: 'numeric',
          }).format(d);
      return {
        label,
        cubicMeters: entry.cubicMeters,
      };
    });

  return (
    <Card>
      <CardHeader className="flex-row items-start justify-between">
        <div>
          <CardTitle>{t('water.dailyChartTitle')}</CardTitle>
          <CardDescription>{t('water.dailyChartSubtitle')}</CardDescription>
        </div>
        <div className="flex items-center gap-2 text-xs text-content-secondary">
          <span className="h-2 w-2 rounded-full bg-data-water" aria-hidden="true" />
          <span>{t('water.legend')}</span>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <Skeleton className="h-[250px] w-full" />
        ) : (
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 20, right: 8, left: -16, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="var(--border-subtle)" />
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
                    `${formatNumber(value, locale)} m³`,
                    t('water.legend'),
                  ]}
                />
                <Bar dataKey="cubicMeters" radius={[6, 6, 0, 0]} maxBarSize={34}>
                  <LabelList
                    dataKey="cubicMeters"
                    position="top"
                    fill="var(--text-primary)"
                    fontSize={11}
                  />
                  {chartData.map((_, idx) => (
                    <Cell
                      key={idx}
                      fill={
                        idx === chartData.length - 1
                          ? 'var(--data-water-highlight)'
                          : 'var(--data-water-series)'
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
