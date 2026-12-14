import * as React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { Upload } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { formatNumber } from '@/shared/lib/utils';
import type { ApiError, UtilityBill } from '@/shared/types';
import {
  Button,
  Card,
  CardContent,
  SelectField,
  TextField,
} from '@/shared/ui';
import { useCreateUtilityBillMutation } from '../hooks/useElectricity';
import {
  utilityBillSchema,
  type UtilityBillValues,
} from '../schemas/electricitySchemas';

const MONTHS = [
  { value: '2026-11', label: 'November 2026' },
  { value: '2026-10', label: 'October 2026' },
  { value: '2026-09', label: 'September 2026' },
];

export function MonthlyBillForm({
  bills,
  locale,
  utility = 'electricity',
}: {
  bills: UtilityBill[];
  locale: string;
  utility?: 'electricity' | 'water';
}) {
  const { t } = useTranslation();
  const mutation = useCreateUtilityBillMutation();
  const [activeTab, setActiveTab] = React.useState<'bill' | 'history'>('bill');
  const [receiptFile, setReceiptFile] = React.useState<File | null>(null);
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [savedOk, setSavedOk] = React.useState(false);

  const filteredBills = bills.filter((b) => b.utility === utility);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<UtilityBillValues>({
    resolver: zodResolver(utilityBillSchema),
    defaultValues: {
      billingMonth: '2026-11',
      totalUsage: utility === 'water' ? 2480 : 28400,
      amountEgp: utility === 'water' ? 6200 : 49700,
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setServerError(null);
    setSavedOk(false);
    try {
      await mutation.mutateAsync({ ...values, utility, receipt: receiptFile });
      setSavedOk(true);
      setReceiptFile(null);
    } catch (err) {
      const apiErr = err as ApiError;
      if (apiErr.fieldErrors) {
        for (const [key, msg] of Object.entries(apiErr.fieldErrors)) {
          setError(key as keyof UtilityBillValues, { message: msg });
        }
      }
      setServerError(apiErr.message);
    }
  });

  return (
    <Card>
      <div className="flex border-b border-border px-5 pt-3">
        <button
          type="button"
          onClick={() => setActiveTab('history')}
          className={`flex-1 border-b-2 pb-2.5 text-start text-[13px] font-medium transition-colors ${
            activeTab === 'history'
              ? 'border-action-primary text-action-primary'
              : 'border-transparent text-content-secondary hover:text-content-primary'
          }`}
        >
          {t('electricity.tabDaily')}
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('bill')}
          className={`flex-1 border-b-2 pb-2.5 text-start text-[13px] font-medium transition-colors ${
            activeTab === 'bill'
              ? 'border-action-primary text-action-primary'
              : 'border-transparent text-content-secondary hover:text-content-primary'
          }`}
        >
          {t('electricity.tabBill')}
        </button>
      </div>

      <CardContent className="pt-4">
        {activeTab === 'history' ? (
          <div className="space-y-2.5">
            {filteredBills.length === 0 ? (
              <p className="py-4 text-center text-xs text-content-secondary">
                {t('common.noData')}
              </p>
            ) : (
              filteredBills.map((bill) => (
                <div
                  key={bill.id}
                  className="flex items-center justify-between rounded-control border border-border-subtle bg-surface-raised px-3.5 py-2.5 text-xs"
                >
                  <div>
                    <p className="font-medium text-content-primary">{bill.billingMonth}</p>
                    <p className="text-content-secondary">
                      {formatNumber(bill.totalUsage, locale)}{' '}
                      {utility === 'water' ? 'm³' : 'kWh'} ·{' '}
                      {formatNumber(bill.amountEgp, locale)} EGP
                    </p>
                  </div>
                  <span className="font-semibold text-data-electricity">
                    {formatNumber(bill.kgCo2e, locale)} kg CO2e
                  </span>
                </div>
              ))
            )}
          </div>
        ) : (
          <form onSubmit={onSubmit} className="flex flex-col gap-3" noValidate>
            {serverError ? (
              <div
                className="rounded-control border border-status-error/40 bg-status-error/10 px-3 py-2 text-xs text-status-error"
                role="alert"
              >
                {serverError}
              </div>
            ) : null}
            {savedOk ? (
              <div
                className="rounded-control border border-action-primary/40 bg-status-success-surface px-3 py-2 text-xs text-status-on-success-surface"
                role="status"
              >
                Utility bill saved.
              </div>
            ) : null}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <SelectField
                label={t('electricity.billingMonth')}
                options={MONTHS}
                error={errors.billingMonth?.message}
                {...register('billingMonth')}
              />
              <TextField
                label={
                  utility === 'water' ? 'Total water (m³)' : t('electricity.totalKwh')
                }
                type="number"
                error={errors.totalUsage?.message}
                {...register('totalUsage')}
              />
            </div>

            <TextField
              label={t('electricity.amountEgp')}
              type="number"
              error={errors.amountEgp?.message}
              {...register('amountEgp')}
            />

            <label className="flex cursor-pointer flex-col items-center justify-center gap-1 rounded-control border border-dashed border-border-control bg-surface-raised/60 px-4 py-3.5 text-center transition-colors hover:border-action-primary">
              <div className="flex items-center gap-2 text-xs font-medium text-content-primary">
                <Upload className="h-3.5 w-3.5 text-action-primary" aria-hidden="true" />
                <span>
                  {receiptFile ? receiptFile.name : t('electricity.uploadReceipt')}
                </span>
              </div>
              <span className="text-[11px] text-content-secondary">
                {t('electricity.uploadHint')}
              </span>
              <input
                type="file"
                accept=".pdf,.png,.jpg,.jpeg"
                className="sr-only"
                onChange={(e) => setReceiptFile(e.target.files?.[0] ?? null)}
              />
            </label>

            <Button type="submit" className="w-full" disabled={mutation.isPending}>
              {t('electricity.saveBill')}
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
