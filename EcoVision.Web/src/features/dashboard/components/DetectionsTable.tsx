import type { ColumnDef } from '@tanstack/react-table';
import { useTranslation } from 'react-i18next';
import { formatNumber } from '@/shared/lib/utils';
import type { DetectionRecord } from '@/shared/types';
import { DataTable } from '@/shared/ui';

export function DetectionsTable({
  detections,
  locale,
  isLoading,
}: {
  detections: DetectionRecord[];
  locale: string;
  isLoading?: boolean;
}) {
  const { t } = useTranslation();

  const columns: ColumnDef<DetectionRecord, unknown>[] = [
    {
      accessorKey: 'time',
      header: () => t('dashboard.time'),
      cell: ({ row }) => (
        <span className="text-content-primary">{row.original.time}</span>
      ),
    },
    {
      accessorKey: 'detector',
      header: () => t('dashboard.detector'),
      cell: ({ row }) => {
        const det = row.original.detector;
        const color =
          det === 'Food'
            ? 'text-data-food'
            : det === 'Electricity Consumption'
              ? 'text-data-electricity'
              : 'text-data-smoke';
        return <span className={`font-medium ${color}`}>{det}</span>;
      },
    },
    {
      accessorKey: 'kgCo2e',
      header: () => t('dashboard.kgCo2e'),
      cell: ({ row }) => (
        <span>{formatNumber(row.original.kgCo2e, locale, { minimumFractionDigits: 2 })}</span>
      ),
    },
  ];

  return (
    <DataTable
      title={t('dashboard.recentDetections')}
      data={detections}
      columns={columns}
      pageSize={4}
      isLoading={isLoading}
    />
  );
}
