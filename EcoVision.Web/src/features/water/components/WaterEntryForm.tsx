import * as React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import type { ApiError } from '@/shared/types';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  TextField,
} from '@/shared/ui';
import { useCreateWaterEntryMutation } from '../hooks/useWater';
import { waterEntrySchema, type WaterEntryValues } from '../schemas/waterSchema';

export function WaterEntryForm() {
  const { t } = useTranslation();
  const mutation = useCreateWaterEntryMutation();
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [savedOk, setSavedOk] = React.useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<WaterEntryValues>({
    resolver: zodResolver(waterEntrySchema),
    defaultValues: {
      date: '2026-11-23',
      cubicMeters: 85,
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
          setError(key as keyof WaterEntryValues, { message: msg });
        }
      }
      setServerError(apiErr.message);
    }
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('water.logTitle')}</CardTitle>
        <CardDescription>{t('water.logSubtitle')}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate>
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
              Water entry saved.
            </div>
          ) : null}

          <TextField
            label={t('water.date')}
            type="date"
            error={errors.date?.message}
            {...register('date')}
          />

          <TextField
            label={t('water.waterConsumed')}
            type="number"
            helperText={t('water.conversionHint')}
            error={errors.cubicMeters?.message}
            {...register('cubicMeters')}
          />

          <Button type="submit" className="w-full" disabled={mutation.isPending}>
            {t('water.saveEntry')}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
