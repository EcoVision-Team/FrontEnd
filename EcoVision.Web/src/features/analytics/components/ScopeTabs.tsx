import { useTranslation } from 'react-i18next';
import { cn } from '@/shared/lib/utils';

export type AnalyticsTab = 'week' | 'month' | 'year' | 'scopes';

export function ScopeTabs({
  activeTab,
  onChange,
}: {
  activeTab: AnalyticsTab;
  onChange: (tab: AnalyticsTab) => void;
}) {
  const { t } = useTranslation();

  const tabs: Array<{ id: AnalyticsTab; label: string }> = [
    { id: 'week', label: t('analytics.tabs.week') },
    { id: 'month', label: t('analytics.tabs.month') },
    { id: 'year', label: t('analytics.tabs.year') },
    { id: 'scopes', label: t('analytics.tabs.scopes') },
  ];

  return (
    <div
      role="tablist"
      aria-label="Analytics period and scope tabs"
      className="inline-flex flex-wrap items-center gap-1 rounded-card border border-border bg-surface-card p-1"
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={cn(
              'h-8 rounded-control px-4 text-[13px] font-medium transition-colors',
              isActive
                ? 'bg-surface-selected text-action-primary'
                : 'text-content-secondary hover:text-content-primary',
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
