import { Users, Zap } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { DashboardSummary } from '@/shared/types';
import { StatusBadge } from '@/shared/ui';

export function AiMonitoringCard({
  signals,
}: {
  signals: DashboardSummary['signals'];
}) {
  const { t } = useTranslation();

  function renderIcon(category: DashboardSummary['signals'][number]['category']) {
    switch (category) {
      case 'food':
        return (
          <img src="/assets/food-icon.svg" alt="" width={18} height={18} className="h-[18px] w-[18px]" />
        );
      case 'occupancy':
        return <Users className="h-[18px] w-[18px] text-content-secondary" aria-hidden="true" />;
      case 'electricity':
        return <Zap className="h-[18px] w-[18px] text-data-electricity" aria-hidden="true" />;
      case 'smoke':
        return (
          <img src="/assets/smoke-icon.svg" alt="" width={18} height={18} className="h-[18px] w-[18px]" />
        );
    }
  }

  function labelColor(category: DashboardSummary['signals'][number]['category']) {
    if (category === 'food') return 'text-data-food';
    if (category === 'electricity') return 'text-data-electricity';
    return 'text-content-secondary';
  }

  return (
    <div className="rounded-card border border-border-control bg-surface-card p-5">
      <div className="mb-5">
        <h3 className="text-lg font-semibold leading-7 text-content-primary">
          {t('dashboard.aiMonitoring')}
        </h3>
        <p className="text-xs text-content-secondary">{t('dashboard.liveSignals')}</p>
      </div>

      <div className="flex flex-col">
        {signals.map((sig, idx) => (
          <div key={sig.id} className="flex flex-col">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className="flex h-5 w-5 items-center justify-center">
                  {renderIcon(sig.category)}
                </span>
                <span className={`text-[13px] font-medium ${labelColor(sig.category)}`}>
                  {sig.label}
                </span>
              </div>
              <StatusBadge tone="success" label={t('dashboard.active')} />
            </div>
            {idx < signals.length - 1 ? (
              <div className="ms-2.5 my-2 h-6 w-px bg-action-primary/40" aria-hidden="true" />
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
