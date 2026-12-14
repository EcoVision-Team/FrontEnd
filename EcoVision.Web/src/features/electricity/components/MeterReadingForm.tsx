import * as React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { formatDateLabel, formatNumber } from '@/shared/lib/utils';
import type { ApiError, MeterReading } from '@/shared/types';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  SelectField,
  TextField,
} from '@/shared/ui';
import { useCreateMeterReadingMutation } from '../hooks/useElectricity';
import {
  meterReadingSchema,
  type MeterReadingValues,
} from '../schemas/electricitySchemas';

const ZONES = [
  { value: 'Main Campus', label: 'Main Campus' },
  { value: 'Engineering Wing', label: 'Engineering Wing' },
  { value: 'Science Labs', label: 'Science Labs' },
  { value: 'Student Center', label: 'Student Center' },
];

export function MeterReadingForm({
  latestReading,
  locale,
}: {
  latestReading?: MeterReading;
  locale: string;
}) {
  const { t } = useTranslation();
  const mutation = useCreateMeterReadingMutation();
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [savedOk, setSavedOk] = React.useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<MeterReadingValues>({
    resolver: zodResolver(meterReadingSchema),
    defaultValues: {
      date: '2026-11-23',
      meterKwh: latestReading ? latestReading.meterKwh + 960 : 129410,
      zone: 'Main Campus',
      notes: '',
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setServerError(null);
    setSavedOk(false);
    try {
      await mutation.mutateAsync(values);
      setSavedOk(true);
    } catch (err) {
      const apiErr = err as ApiError;
      if (apiErr.fieldErrors) {
        for (const [key, msg] of Object.entries(apiErr.fieldErrors)) {
          setError(key as keyof MeterReadingValues, { message: msg });
        }
      }
      setServerError(apiErr.message);
    }
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('electricity.addReadingTitle')}</CardTitle>
        <CardDescription>{t('electricity.addReadingSubtitle')}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="flex flex-col gap-3.5" noValidate>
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
              Reading saved and emissions updated.
            </div>
          ) : null}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <TextField
              label={t('electricity.readingDate')}
              type="date"
              error={errors.date?.message}
              {...register('date')}
            />
            <TextField
              label={t('electricity.meterReading')}
              type="number"
              error={errors.meterKwh?.message}
              {...register('meterKwh')}
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <SelectField
              label={t('electricity.zone')}
              options={ZONES}
              error={errors.zone?.message}
              {...register('zone')}
            />
            <TextField
              label={t('electricity.notes')}
              placeholder="Optional note"
              error={errors.notes?.message}
              {...register('notes')}
            />
          </div>

          {latestReading ? (
            <p className="text-xs text-content-secondary">
              {t('electricity.previousReading', {
                value: formatNumber(latestReading.meterKwh, locale),
                date: formatDateLabel(latestReading.date, locale),
              })}
            </p>
          ) : null}

          <Button type="submit" className="mt-1 w-full" disabled={mutation.isPending}>
            {t('electricity.saveReading')}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
