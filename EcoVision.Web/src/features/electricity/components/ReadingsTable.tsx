import type { ColumnDef } from '@tanstack/react-table';
import { useTranslation } from 'react-i18next';
import { downloadCsv } from '@/shared/lib/csv';
import { formatDateLabel, formatNumber } from '@/shared/lib/utils';
import type { MeterReading } from '@/shared/types';
import { DataTable, StatusBadge } from '@/shared/ui';

export function ReadingsTable({
  readings,
  locale,
  isLoading,
}: {
  readings: MeterReading[];
  locale: string;
  isLoading?: boolean;
}) {
  const { t } = useTranslation();

  const columns: ColumnDef<MeterReading, unknown>[] = [
    {
      accessorKey: 'date',
      header: () => t('water.date'),
      cell: ({ row }) => formatDateLabel(row.original.date, locale),
    },
    {
      accessorKey: 'meterKwh',
      header: () => 'Meter kWh',
      cell: ({ row }) => formatNumber(row.original.meterKwh, locale),
    },
    {
      accessorKey: 'deltaKwh',
      header: () => 'Delta kWh',
      cell: ({ row }) => (
        <span className="font-medium text-data-electricity">
          {formatNumber(row.original.deltaKwh, locale)}
        </span>
      ),
    },
    {
      accessorKey: 'kgCo2e',
      header: () => t('dashboard.kgCo2e'),
      cell: ({ row }) => formatNumber(row.original.kgCo2e, locale),
    },
    {
      accessorKey: 'status',
      header: () => 'Status',
      cell: ({ row }) => {
        const st = row.original.status ?? 'on_track';
        if (st === 'review_needed') return <StatusBadge tone="warning" label="Review needed" />;
        if (st === 'reading_error') return <StatusBadge tone="error" label="Reading error" />;
        return <StatusBadge tone="success" label="On track" />;
      },
    },
  ];

  function handleExport() {
    downloadCsv(
      'ecovision-electricity-readings.csv',
      ['Date', 'Zone', 'Meter kWh', 'Delta kWh', 'kg CO2e', 'Notes'],
      readings.map((r) => [
        r.date,
        r.zone,
        r.meterKwh,
        r.deltaKwh,
        r.kgCo2e,
        r.notes ?? '',
      ]),
    );
  }

  return (
    <DataTable
      title={t('electricity.recentReadings')}
      subtitle={t('electricity.recentSubtitle')}
      data={readings}
      columns={columns}
      pageSize={4}
      isLoading={isLoading}
      onExportCsv={handleExport}
      exportLabel={t('common.exportCsv')}
    />
  );
}
