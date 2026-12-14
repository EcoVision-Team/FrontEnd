import * as React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Button, TextField } from '@/shared/ui';
import { useForgotPasswordMutation } from '../hooks/useAuthMutations';
import {
  forgotPasswordSchema,
  type ForgotPasswordValues,
} from '../schemas/authSchemas';

export function ForgotPasswordForm() {
  const { t } = useTranslation();
  const mutation = useForgotPasswordMutation();
  const [submitted, setSubmitted] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = handleSubmit(async (values) => {
    await mutation.mutateAsync(values);
    setSubmitted(true);
  });

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-7" noValidate>
      <div className="flex flex-col gap-2">
        <h1 className="text-[32px] font-semibold leading-[42px] text-content-primary">
          {t('auth.forgotTitle')}
        </h1>
        <p className="text-sm text-content-secondary">{t('auth.forgotSubtitle')}</p>
      </div>

      {submitted ? (
        <div
          className="rounded-control border border-action-primary/40 bg-status-success-surface px-4 py-3 text-sm text-status-on-success-surface"
          role="status"
        >
          {t('auth.resetSent')}
        </div>
      ) : (
        <>
          <TextField
            label={t('auth.workEmail')}
            type="email"
            inputSize="lg"
            placeholder={t('auth.workEmailPlaceholder')}
            error={errors.email?.message}
            {...register('email')}
          />
          <Button type="submit" size="lg" className="w-full" disabled={mutation.isPending}>
            {t('auth.sendResetLink')}
          </Button>
        </>
      )}

      <Link
        to="/login"
        className="inline-flex items-center gap-1.5 text-sm text-content-secondary hover:text-content-primary"
      >
        <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
        <span>{t('auth.backToSignIn')}</span>
      </Link>
    </form>
  );
}
