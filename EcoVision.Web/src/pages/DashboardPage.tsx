import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import {
  AiMonitoringCard,
  DetectionsTable,
  OccupancyCard,
  StatCards,
  TipBanner,
  TrendCard,
  useDashboardQuery,
} from '@/features/dashboard';
import { usePreferencesStore } from '@/shared/hooks/usePreferencesStore';
import { Skeleton } from '@/shared/ui';

export function DashboardPage() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const from = searchParams.get('from') ?? undefined;
  const to = searchParams.get('to') ?? undefined;
  const { locale, cameraModuleEnabled } = usePreferencesStore();
  const { data, isLoading } = useDashboardQuery({ from, to });

  if (isLoading || !data) {
    return (
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <Skeleton className="h-[134px] w-full" />
          <Skeleton className="h-[320px] w-full" />
          <Skeleton className="h-[300px] w-full" />
        </div>
        <div className="space-y-6">
          <Skeleton className="h-[200px] w-full" />
          <Skeleton className="h-[320px] w-full" />
        </div>
      </div>
    );
  }

  const { dashboard } = data;

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[1fr_320px]">
        {/* Main Column */}
        <div className="flex flex-col gap-6">
          <TipBanner tip={dashboard.tip} />
          <StatCards summary={dashboard} locale={locale} />
          <DetectionsTable
            detections={dashboard.recentDetections}
            locale={locale}
            isLoading={isLoading}
          />
        </div>

        {/* Right Signal Column */}
        <div className="flex flex-col gap-6">
          <TrendCard trend={dashboard.trend} />
          {cameraModuleEnabled ? (
            <>
              <AiMonitoringCard signals={dashboard.signals} />
              <OccupancyCard occupancy={dashboard.occupancy} locale={locale} />
            </>
          ) : null}
        </div>
      </div>

      <p className="text-[11px] text-content-secondary">
        {t('common.previewDisclaimer')}
      </p>
    </div>
  );
}
