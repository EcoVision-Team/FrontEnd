import { Download } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useMeterReadingsQuery, useUtilityBillsQuery } from '@/features/electricity';
import { useWaterEntriesQuery } from '@/features/water';
import { downloadCsv } from '@/shared/lib/csv';
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui';

export function ReportsPage() {
  const { t } = useTranslation();
  const readingsQuery = useMeterReadingsQuery();
  const waterQuery = useWaterEntriesQuery();
  const billsQuery = useUtilityBillsQuery();

  const readings = readingsQuery.data?.items ?? [];
  const waterEntries = waterQuery.data?.items ?? [];
  const bills = billsQuery.data?.items ?? [];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-[28px] font-semibold leading-[41px] text-content-primary">
          {t('reports.title')}
        </h1>
        <p className="text-sm text-content-secondary">{t('reports.subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Electricity Readings Report</CardTitle>
            <CardDescription>
              {readings.length} cumulative & delta records with CO2e
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              className="w-full"
              onClick={() =>
                downloadCsv(
                  'ecovision-electricity-report.csv',
                  ['Date', 'Zone', 'Meter kWh', 'Delta kWh', 'kg CO2e', 'Notes'],
                  readings.map((r) => [
                    r.date,
                    r.zone,
                    r.meterKwh,
                    r.deltaKwh,
                    r.kgCo2e,
                    r.notes ?? '',
                  ]),
                )
              }
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{t('reports.generateCsv')}</span>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Water Consumption Report</CardTitle>
            <CardDescription>
              {waterEntries.length} daily water entries in m³ and kg CO2e
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              variant="secondary"
              className="w-full"
              onClick={() =>
                downloadCsv(
                  'ecovision-water-report.csv',
                  ['Date', 'Zone', 'Water (m³)', 'kg CO2e'],
                  waterEntries.map((w) => [
                    w.date,
                    w.zone ?? 'Main Campus',
                    w.cubicMeters,
                    w.kgCo2e,
                  ]),
                )
              }
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{t('reports.generateCsv')}</span>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Monthly Utility Bills</CardTitle>
            <CardDescription>
              {bills.length} utility bills with EGP totals and emissions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              variant="secondary"
              className="w-full"
              onClick={() =>
                downloadCsv(
                  'ecovision-utility-bills.csv',
                  ['Utility', 'Billing Month', 'Usage', 'Amount (EGP)', 'kg CO2e', 'Receipt'],
                  bills.map((b) => [
                    b.utility,
                    b.billingMonth,
                    b.totalUsage,
                    b.amountEgp,
                    b.kgCo2e,
                    b.receiptFileName ?? '',
                  ]),
                )
              }
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{t('reports.generateCsv')}</span>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
