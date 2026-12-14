import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
  type ColumnDef,
} from '@tanstack/react-table';
import { ArrowLeft, ArrowRight, Download } from 'lucide-react';
import { Button } from './Button';
import { EmptyState, Skeleton } from './Skeleton';

interface DataTableProps<TData> {
  title?: string;
  subtitle?: string;
  data: TData[];
  columns: ColumnDef<TData, unknown>[];
  pageSize?: number;
  isLoading?: boolean;
  emptyMessage?: string;
  onExportCsv?: () => void;
  exportLabel?: string;
}

export function DataTable<TData>({
  title,
  subtitle,
  data,
  columns,
  pageSize = 4,
  isLoading = false,
  emptyMessage = 'No data for the selected period.',
  onExportCsv,
  exportLabel = 'Export CSV',
}: DataTableProps<TData>) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: {
        pageSize,
      },
    },
  });

  const pageCount = table.getPageCount();
  const currentPage = table.getState().pagination.pageIndex;

  return (
    <div className="flex flex-col rounded-card border border-border bg-surface-card">
      {(title || onExportCsv) && (
        <div className="flex flex-wrap items-start justify-between gap-3 p-5 pb-3">
          <div>
            {title ? (
              <h3 className="text-base font-medium leading-[23px] text-content-primary">
                {title}
              </h3>
            ) : null}
            {subtitle ? (
              <p className="mt-0.5 text-xs leading-[17px] text-content-secondary">
                {subtitle}
              </p>
            ) : null}
          </div>
          {onExportCsv ? (
            <Button variant="secondary" size="md" onClick={onExportCsv}>
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{exportLabel}</span>
            </Button>
          ) : null}
        </div>
      )}

      {isLoading ? (
        <div className="space-y-2 p-5">
          <Skeleton className="h-9 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </div>
      ) : data.length === 0 ? (
        <div className="p-5 pt-2">
          <EmptyState title={emptyMessage} />
        </div>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-start">
              <thead>
                {table.getHeaderGroups().map((headerGroup) => (
                  <tr
                    key={headerGroup.id}
                    className="border-y border-border-subtle bg-surface-raised"
                  >
                    {headerGroup.headers.map((header) => (
                      <th
                        key={header.id}
                        className="px-5 py-2.5 text-start text-[11px] font-medium leading-[16px] text-content-secondary"
                      >
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column.columnDef.header,
                              header.getContext(),
                            )}
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody>
                {table.getRowModel().rows.map((row) => (
                  <tr
                    key={row.id}
                    className="border-b border-border-subtle transition-colors last:border-b-0 hover:bg-surface-raised"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td
                        key={cell.id}
                        className="px-5 py-3 text-[13px] leading-[19px] text-content-primary"
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between border-t border-border-subtle px-5 py-3 text-xs text-content-secondary">
            <span>
              Showing {table.getRowModel().rows.length} of {data.length}
            </span>
            {pageCount > 1 ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => table.previousPage()}
                  disabled={!table.getCanPreviousPage()}
                  className="rounded p-1 hover:bg-surface-raised disabled:opacity-40"
                  aria-label="Previous page"
                >
                  <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
                </button>
                {Array.from({ length: pageCount }, (_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => table.setPageIndex(i)}
                    className={
                      i === currentPage
                        ? 'font-semibold text-action-primary'
                        : 'hover:text-content-primary'
                    }
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => table.nextPage()}
                  disabled={!table.getCanNextPage()}
                  className="rounded p-1 hover:bg-surface-raised disabled:opacity-40"
                  aria-label="Next page"
                >
                  <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                </button>
              </div>
            ) : null}
          </div>
        </>
      )}
    </div>
  );
}
