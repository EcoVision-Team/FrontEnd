import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useTranslation } from 'react-i18next';
import { formatNumber } from '@/shared/lib/utils';
import { Card, CardContent } from '@/shared/ui';

export function CategoryTrendCard({
  title,
  subtitle,
  value,
  unit,
  dotColorClass,
  strokeVar,
  series,
  locale,
}: {
  title: string;
  subtitle: string;
  value: number;
  unit: string;
  dotColorClass: string;
  strokeVar: string;
  series: Array<{ date: string; value: number }>;
  locale: string;
}) {
  const { t } = useTranslation();
  const gradId = `grad-${title.toLowerCase().replace(/\s+/g, '-')}`;

  return (
    <Card>
      <CardContent className="pt-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <span className={`h-2 w-2 rounded-full ${dotColorClass}`} aria-hidden="true" />
              <h3 className="text-base font-medium text-content-primary">{title}</h3>
            </div>
            <p className="mt-0.5 text-xs text-content-secondary">{subtitle}</p>
          </div>
          <span className="text-[11px] text-content-secondary">
            {t('analytics.dailyEmissions')}
          </span>
        </div>

        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-[28px] font-semibold leading-9 text-content-primary">
            {formatNumber(value, locale)}
          </span>
          <span className="text-xs font-medium text-content-secondary">{unit}</span>
        </div>

        <div className="mt-4 h-[140px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={series} margin={{ top: 6, right: 6, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={strokeVar} stopOpacity={0.28} />
                  <stop offset="100%" stopColor={strokeVar} stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke="var(--border-subtle)" />
              <XAxis
                dataKey="date"
                axisLine={false}
                tickLine={false}
                interval={3}
                tick={{ fill: 'var(--text-secondary)', fontSize: 10 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: 'var(--text-secondary)', fontSize: 10 }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--surface-raised)',
                  borderColor: 'var(--border-default)',
                  borderRadius: '10px',
                  color: 'var(--text-primary)',
                  fontSize: '12px',
                }}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke={strokeVar}
                strokeWidth={2}
                fill={`url(#${gradId})`}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
