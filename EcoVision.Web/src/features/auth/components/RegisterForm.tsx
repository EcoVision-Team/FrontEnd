import * as React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight, Check } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import type { ApiError } from '@/shared/types';
import { Button, TextField } from '@/shared/ui';
import { useRegisterMutation } from '../hooks/useAuthMutations';
import { registerSchema, type RegisterValues } from '../schemas/authSchemas';

export function RegisterForm() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const registerMutation = useRegisterMutation();
  const [serverError, setServerError] = React.useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    setError,
    formState: { errors },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      password: '',
      confirmPassword: '',
      agreeTerms: true,
    },
  });

  const agreeTerms = watch('agreeTerms');

  const onSubmit = handleSubmit(async (values) => {
    setServerError(null);
    try {
      await registerMutation.mutateAsync(values);
      navigate('/verify-email');
    } catch (err) {
      const apiErr = err as ApiError;
      if (apiErr.fieldErrors) {
        for (const [key, msg] of Object.entries(apiErr.fieldErrors)) {
          setError(key as keyof RegisterValues, { message: msg });
        }
      } else {
        setServerError(apiErr.message);
      }
    }
  });

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5" noValidate>
      <div className="flex flex-col gap-1.5">
        <h1 className="text-[32px] font-semibold leading-[42px] text-content-primary">
          {t('auth.registerTitle')}
        </h1>
        <p className="text-sm text-content-secondary">
          {t('auth.registerSubtitle')}
        </p>
      </div>

      {serverError ? (
        <div
          className="rounded-control border border-status-error/40 bg-status-error/10 px-4 py-2.5 text-xs text-status-error"
          role="alert"
        >
          {serverError}
        </div>
      ) : null}

      <div className="flex flex-col gap-4">
        <TextField
          label={t('auth.fullName')}
          inputSize="lg"
          placeholder={t('auth.fullNamePlaceholder')}
          error={errors.fullName?.message}
          {...register('fullName')}
        />

        <TextField
          label={t('auth.phoneNumber')}
          type="tel"
          inputSize="lg"
          placeholder={t('auth.phonePlaceholder')}
          error={errors.phone?.message}
          {...register('phone')}
        />

        <TextField
          label={t('auth.yourEmail')}
          type="email"
          inputSize="lg"
          placeholder={t('auth.emailPlaceholder')}
          error={errors.email?.message}
          {...register('email')}
        />

        <TextField
          label={t('auth.password')}
          type="password"
          inputSize="lg"
          placeholder="••••••••••••"
          helperText={t('auth.passwordHelper')}
          error={errors.password?.message}
          {...register('password')}
        />

        <TextField
          label={t('auth.confirmPassword')}
          type="password"
          inputSize="lg"
          placeholder={t('auth.confirmPasswordPlaceholder')}
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />

        <div className="flex flex-col gap-1">
          <button
            type="button"
            role="checkbox"
            aria-checked={Boolean(agreeTerms)}
            onClick={() => setValue('agreeTerms', (!agreeTerms) as true, { shouldValidate: true })}
            className="flex items-center gap-2.5 text-start text-xs text-content-secondary hover:text-content-primary"
          >
            <span
              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border transition-colors ${
                agreeTerms
                  ? 'border-action-primary bg-action-primary text-content-on-accent'
                  : 'border-border-control bg-surface-input'
              }`}
            >
              {agreeTerms ? <Check className="h-3 w-3 stroke-[3]" /> : null}
            </span>
            <span>{t('auth.agreeTerms')}</span>
          </button>
          {errors.agreeTerms ? (
            <p className="text-xs text-status-error" role="alert">
              {errors.agreeTerms.message}
            </p>
          ) : null}
        </div>
      </div>

      <Button
        type="submit"
        size="lg"
        className="mt-1 w-full"
        disabled={registerMutation.isPending}
      >
        <span>{t('auth.continueAction')}</span>
        <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
      </Button>

      <div className="flex items-center justify-center gap-2 text-[13px]">
        <span className="text-content-secondary">{t('auth.alreadyHaveAccount')}</span>
        <Link to="/login" className="font-medium text-action-primary hover:underline">
          {t('auth.signInTitle')}
        </Link>
      </div>
    </form>
  );
}
