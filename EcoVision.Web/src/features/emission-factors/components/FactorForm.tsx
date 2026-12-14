import * as React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  SelectField,
  TextField,
} from '@/shared/ui';
import { useCreateEmissionFactorMutation } from '../hooks/useEmissionFactors';
import {
  emissionFactorSchema,
  type EmissionFactorValues,
} from '../schemas/factorSchema';

const UTILITY_OPTIONS = [
  { value: 'electricity', label: 'Electricity (kWh)' },
  { value: 'water', label: 'Water (m³)' },
  { value: 'food', label: 'Food (event)' },
  { value: 'smoke', label: 'Smoke (event)' },
];

export function FactorForm() {
  const { t } = useTranslation();
  const mutation = useCreateEmissionFactorMutation();
  const [savedOk, setSavedOk] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EmissionFactorValues>({
    resolver: zodResolver(emissionFactorSchema),
    defaultValues: {
      utility: 'electricity',
      name: 'Egypt Grid Electricity (Updated)',
      value: 0.447,
      unit: 'kg CO2e / kWh',
      source: 'Egypt Ministry of Electricity 2026',
      effectiveFrom: '2026-12-01',
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setSavedOk(false);
    await mutation.mutateAsync(values);
    setSavedOk(true);
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('emissionFactors.addFactor')}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="flex flex-col gap-3.5" noValidate>
          {savedOk ? (
            <div
              className="rounded-control border border-action-primary/40 bg-status-success-surface px-3 py-2 text-xs text-status-on-success-surface"
              role="status"
            >
              New emission factor version published.
            </div>
          ) : null}

          <SelectField
            label={t('emissionFactors.utility')}
            options={UTILITY_OPTIONS}
            error={errors.utility?.message}
            {...register('utility')}
          />
          <TextField
            label="Factor name"
            error={errors.name?.message}
            {...register('name')}
          />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <TextField
              label={t('emissionFactors.value')}
              type="number"
              step="0.001"
              error={errors.value?.message}
              {...register('value')}
            />
            <TextField
              label={t('emissionFactors.unit')}
              error={errors.unit?.message}
              {...register('unit')}
            />
          </div>
          <TextField
            label={t('emissionFactors.source')}
            error={errors.source?.message}
            {...register('source')}
          />
          <TextField
            label={t('emissionFactors.effectiveFrom')}
            type="date"
            error={errors.effectiveFrom?.message}
            {...register('effectiveFrom')}
          />

          <Button type="submit" className="mt-1 w-full" disabled={mutation.isPending}>
            {t('emissionFactors.addFactor')}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
