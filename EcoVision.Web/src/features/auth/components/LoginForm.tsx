import * as React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight, Check } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/shared/hooks/useAuthStore';
import { Button, TextField } from '@/shared/ui';
import { useLoginMutation } from '../hooks/useAuthMutations';
import { loginSchema, type LoginValues } from '../schemas/authSchemas';

export function LoginForm() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { sessionNotice, clearNotice } = useAuthStore();
  const loginMutation = useLoginMutation();
  const [formError, setFormError] = React.useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: 'admin@greenfield.edu',
      password: 'Password1',
      rememberMe: true,
    },
  });

  const rememberMe = watch('rememberMe');

  const onSubmit = handleSubmit(async (values) => {
    setFormError(null);
    clearNotice();
    try {
      const res = await loginMutation.mutateAsync(values);
      if (!res.user.emailVerified) navigate('/verify-email');
      else if (!res.user.hasEstablishment) navigate('/onboarding');
      else navigate('/');
    } catch {
      // FR-AUTH-02: generic error without revealing whether the email exists
      setFormError(t('auth.invalidCredentials'));
    }
  });

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-7" noValidate>
      <div className="flex flex-col gap-2">
        <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-action-primary">
          {t('auth.welcomeBack')}
        </span>
        <h1 className="text-[32px] font-semibold leading-[42px] text-content-primary">
          {t('auth.signInTitle')}
        </h1>
        <p className="text-sm text-content-secondary">
          {t('auth.signInSubtitle')}
        </p>
      </div>

      {sessionNotice ? (
        <div
          className="rounded-control border border-data-electricity/40 bg-data-electricity/10 px-4 py-2.5 text-xs text-status-warning"
          role="status"
        >
          {sessionNotice}
        </div>
      ) : null}

      {formError ? (
        <div
          className="rounded-control border border-status-error/40 bg-status-error/10 px-4 py-2.5 text-xs text-status-error"
          role="alert"
        >
          {formError}
        </div>
      ) : null}

      <div className="flex flex-col gap-5">
        <TextField
          label={t('auth.workEmail')}
          type="email"
          inputSize="lg"
          placeholder={t('auth.workEmailPlaceholder')}
          autoComplete="email"
          error={errors.email?.message}
          {...register('email')}
        />

        <TextField
          label={t('auth.password')}
          type="password"
          inputSize="lg"
          placeholder="••••••••••••"
          autoComplete="current-password"
          error={errors.password?.message}
          {...register('password')}
        />

        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            role="checkbox"
            aria-checked={rememberMe}
            onClick={() => setValue('rememberMe', !rememberMe)}
            className="flex items-center gap-2.5 text-xs text-content-secondary hover:text-content-primary"
          >
            <span
              className={`flex h-4 w-4 items-center justify-center rounded-[4px] border transition-colors ${
                rememberMe
                  ? 'border-action-primary bg-action-primary text-content-on-accent'
                  : 'border-border-control bg-surface-input'
              }`}
            >
              {rememberMe ? <Check className="h-3 w-3 stroke-[3]" /> : null}
            </span>
            <span>{t('auth.rememberMe')}</span>
          </button>

          <Link
            to="/forgot-password"
            className="text-[13px] font-normal text-action-primary hover:underline"
          >
            {t('auth.forgotPassword')}
          </Link>
        </div>
      </div>

      <Button
        type="submit"
        size="lg"
        className="w-full"
        disabled={loginMutation.isPending}
      >
        <span>{t('auth.signInAction')}</span>
        <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
      </Button>

      <div className="flex items-center gap-2 text-[13px]">
        <span className="text-content-primary">{t('auth.newToBrand')}</span>
        <Link to="/register" className="font-medium text-action-primary hover:underline">
          {t('auth.createAccountLink')}
        </Link>
      </div>

      <div className="flex flex-col items-center gap-5 pt-1">
        <div className="h-px w-full bg-border" />
        <p className="text-center text-xs text-content-secondary">
          {t('auth.secureFooter')}
        </p>
      </div>
    </form>
  );
}
