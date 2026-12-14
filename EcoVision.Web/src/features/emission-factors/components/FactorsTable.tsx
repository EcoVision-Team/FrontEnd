import type { ColumnDef } from '@tanstack/react-table';
import { useTranslation } from 'react-i18next';
import { formatDateLabel, formatNumber } from '@/shared/lib/utils';
import type { EmissionFactor } from '@/shared/types';
import { DataTable, StatusBadge } from '@/shared/ui';

export function FactorsTable({
  factors,
  locale,
  isLoading,
}: {
  factors: EmissionFactor[];
  locale: string;
  isLoading?: boolean;
}) {
  const { t } = useTranslation();

  const columns: ColumnDef<EmissionFactor, unknown>[] = [
    {
      accessorKey: 'utility',
      header: () => t('emissionFactors.utility'),
      cell: ({ row }) => (
        <span className="font-medium capitalize">{row.original.utility}</span>
      ),
    },
    {
      accessorKey: 'name',
      header: () => 'Factor',
      cell: ({ row }) => (
        <div>
          <p className="font-medium text-content-primary">{row.original.name}</p>
          <p className="text-[11px] text-content-secondary">{row.original.source}</p>
        </div>
      ),
    },
    {
      accessorKey: 'value',
      header: () => t('emissionFactors.value'),
      cell: ({ row }) => (
        <span className="font-semibold text-action-primary">
          {formatNumber(row.original.value, locale, { maximumFractionDigits: 4 })}{' '}
          <span className="text-xs font-normal text-content-secondary">
            {row.original.unit}
          </span>
        </span>
      ),
    },
    {
      accessorKey: 'version',
      header: () => t('emissionFactors.version'),
      cell: ({ row }) => `v${row.original.version}`,
    },
    {
      accessorKey: 'effectiveFrom',
      header: () => t('emissionFactors.effectiveFrom'),
      cell: ({ row }) => formatDateLabel(row.original.effectiveFrom, locale),
    },
    {
      accessorKey: 'status',
      header: () => t('emissionFactors.status'),
      cell: ({ row }) =>
        row.original.status === 'active' ? (
          <StatusBadge tone="success" label="Active" />
        ) : (
          <StatusBadge tone="warning" label="Archived" />
        ),
    },
  ];

  return (
    <DataTable
      title={t('emissionFactors.title')}
      subtitle={t('emissionFactors.subtitle')}
      data={factors}
      columns={columns}
      pageSize={6}
      isLoading={isLoading}
    />
  );
}
