import { Zap } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { DashboardSummary } from '@/shared/types';

export function TrendCard({ trend }: { trend: DashboardSummary['trend'] }) {
  const { t } = useTranslation();
  return (
    <div className="overflow-hidden rounded-card border border-[var(--status-alert-border)] bg-surface-card">
      <div className="border-b border-[var(--status-alert-border)] px-5 py-4">
        <h3 className="text-lg font-semibold leading-7 text-[var(--status-alert-border)]">
          {t('dashboard.emissionsTrend')}
        </h3>
        <p className="text-[13px] text-content-secondary">
          {t('dashboard.todayTillNow')}
        </p>
      </div>
      <div className="flex items-start gap-3 p-6">
        <Zap className="mt-0.5 h-9 w-9 shrink-0 text-data-electricity" aria-hidden="true" />
        <div>
          <p className="text-xl font-bold leading-6 text-data-electricity">
            {trend.category}
          </p>
          <p className="mt-1 text-xs text-content-secondary">{trend.detail}</p>
        </div>
      </div>
    </div>
  );
}
