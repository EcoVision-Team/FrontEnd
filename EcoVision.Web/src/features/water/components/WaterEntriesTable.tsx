import type { ColumnDef } from '@tanstack/react-table';
import { useTranslation } from 'react-i18next';
import { formatDateLabel, formatNumber } from '@/shared/lib/utils';
import type { WaterEntry } from '@/shared/types';
import { DataTable } from '@/shared/ui';

export function WaterEntriesTable({
  entries,
  locale,
  isLoading,
}: {
  entries: WaterEntry[];
  locale: string;
  isLoading?: boolean;
}) {
  const { t } = useTranslation();

  const columns: ColumnDef<WaterEntry, unknown>[] = [
    {
      accessorKey: 'date',
      header: () => t('water.date'),
      cell: ({ row }) => formatDateLabel(row.original.date, locale),
    },
    {
      accessorKey: 'cubicMeters',
      header: () => t('water.waterUseCol'),
      cell: ({ row }) => (
        <span className="font-medium text-data-water">
          {formatNumber(row.original.cubicMeters, locale)} m³
        </span>
      ),
    },
    {
      accessorKey: 'kgCo2e',
      header: () => t('dashboard.kgCo2e'),
      cell: ({ row }) =>
        formatNumber(row.original.kgCo2e, locale, { minimumFractionDigits: 2 }),
    },
  ];

  return (
    <DataTable
      title={t('water.recentEntries')}
      data={entries}
      columns={columns}
      pageSize={4}
      isLoading={isLoading}
    />
  );
}
