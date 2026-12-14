import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import { Button, SelectField, TextField } from '@/shared/ui';
import { useSaveEstablishmentMutation } from '../hooks/useEstablishment';
import {
  establishmentSchema,
  type EstablishmentValues,
} from '../schemas/establishmentSchema';

const ESTABLISHMENT_TYPES = [
  { value: 'University campus', label: 'University campus' },
  { value: 'Research building', label: 'Research building' },
  { value: 'School facility', label: 'School facility' },
  { value: 'Corporate office', label: 'Corporate office' },
  { value: 'Hospital / Clinic', label: 'Hospital / Clinic' },
];

export function EstablishmentForm({
  mode = 'onboarding',
  initialValues,
  onSaved,
}: {
  mode?: 'onboarding' | 'settings';
  initialValues?: Partial<EstablishmentValues>;
  onSaved?: () => void;
}) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const saveMutation = useSaveEstablishmentMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EstablishmentValues>({
    resolver: zodResolver(establishmentSchema),
    defaultValues: {
      name: initialValues?.name ?? 'Greenfield University',
      type: initialValues?.type ?? 'University campus',
      city: initialValues?.city ?? 'Cairo',
      areaM2: initialValues?.areaM2 ?? 24000,
      occupants: initialValues?.occupants ?? 1200,
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    await saveMutation.mutateAsync(values);
    if (mode === 'onboarding') {
      navigate('/');
    } else {
      onSaved?.();
    }
  });

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-6" noValidate>
      {mode === 'onboarding' ? (
        <div className="flex flex-col gap-2">
          <h1 className="text-[32px] font-semibold leading-[42px] text-content-primary">
            {t('onboarding.title')}
          </h1>
          <p className="text-sm text-content-secondary">{t('onboarding.subtitle')}</p>
        </div>
      ) : null}

      <div className="flex flex-col gap-4">
        <TextField
          label={t('onboarding.establishmentName')}
          inputSize="lg"
          error={errors.name?.message}
          {...register('name')}
        />

        <SelectField
          label={t('onboarding.establishmentType')}
          selectSize="lg"
          options={ESTABLISHMENT_TYPES}
          error={errors.type?.message}
          {...register('type')}
        />

        <TextField
          label={t('onboarding.city')}
          inputSize="lg"
          error={errors.city?.message}
          {...register('city')}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextField
            label={t('onboarding.areaM2')}
            type="number"
            inputSize="lg"
            error={errors.areaM2?.message}
            {...register('areaM2')}
          />

          <TextField
            label={t('onboarding.occupants')}
            type="number"
            inputSize="lg"
            error={errors.occupants?.message}
            {...register('occupants')}
          />
        </div>
      </div>

      <Button
        type="submit"
        size="lg"
        className="w-full"
        disabled={saveMutation.isPending}
      >
        <span>
          {mode === 'onboarding' ? t('onboarding.createAction') : t('common.save')}
        </span>
        <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
      </Button>

      {mode === 'onboarding' ? (
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-content-secondary">
          <Link
            to="/register"
            className="inline-flex items-center gap-1.5 hover:text-content-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
            <span>{t('onboarding.backToAccount')}</span>
          </Link>
          <span>{t('onboarding.updateLaterHint')}</span>
        </div>
      ) : null}
    </form>
  );
}
