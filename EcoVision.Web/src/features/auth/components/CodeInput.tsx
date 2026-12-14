import * as React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import type { ApiError } from '@/shared/types';
import { Button } from '@/shared/ui';
import { useVerifyEmailMutation } from '../hooks/useAuthMutations';

export function CodeInput() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const verifyMutation = useVerifyEmailMutation();
  const [digits, setDigits] = React.useState<string[]>(['', '', '', '', '']);
  const [error, setError] = React.useState<string | null>(null);
  const [resentNotice, setResentNotice] = React.useState(false);
  const inputRefs = React.useRef<Array<HTMLInputElement | null>>([]);

  function handleChange(index: number, value: string) {
    const cleaned = value.replace(/\D/g, '');
    if (!cleaned) {
      setDigits((prev) => prev.map((d, i) => (i === index ? '' : d)));
      return;
    }

    if (cleaned.length > 1) {
      const next = [...digits];
      cleaned
        .slice(0, 5)
        .split('')
        .forEach((char, offset) => {
          if (index + offset < 5) next[index + offset] = char;
        });
      setDigits(next);
      const focusIdx = Math.min(index + cleaned.length, 4);
      inputRefs.current[focusIdx]?.focus();
      return;
    }

    setDigits((prev) => prev.map((d, i) => (i === index ? cleaned : d)));
    setError(null);
    if (index < 4) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  function handleKeyDown(index: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const code = digits.join('');
    if (code.length !== 5) {
      setError('Please enter all 5 verification digits.');
      return;
    }
    setError(null);
    try {
      await verifyMutation.mutateAsync({ code });
      navigate('/onboarding');
    } catch (err) {
      const apiErr = err as ApiError;
      setError(apiErr.message);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-7" noValidate>
      <div className="flex flex-col gap-2">
        <h1 className="text-[32px] font-semibold leading-[42px] text-content-primary">
          {t('auth.verifyTitle')}
        </h1>
        <p className="text-sm text-content-secondary">{t('auth.verifySubtitle')}</p>
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-[13px] font-medium text-content-primary">
          {t('auth.verifyLabel')}
        </label>
        <div className="flex h-12 items-center justify-center gap-3 rounded-card border border-border-control bg-surface-input px-4">
          {digits.map((digit, index) => (
            <input
              key={index}
              ref={(el) => {
                inputRefs.current[index] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={5}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              aria-label={`Verification digit ${index + 1}`}
              placeholder="—"
              className="h-9 w-12 border-b-2 border-border-control bg-transparent text-center text-lg font-semibold text-content-primary placeholder:text-content-secondary focus:border-action-primary focus:outline-none"
            />
          ))}
        </div>
        {error ? (
          <p className="text-xs text-status-error" role="alert">
            {error}
          </p>
        ) : null}
        {resentNotice ? (
          <p className="text-xs text-status-success" role="status">
            {t('auth.codeResent')}
          </p>
        ) : null}
      </div>

      <div className="flex items-center justify-between text-sm text-content-secondary">
        <Link
          to="/register"
          className="inline-flex items-center gap-1.5 hover:text-content-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
          <span>{t('auth.backToChangeEmail')}</span>
        </Link>
        <button
          type="button"
          onClick={() => setResentNotice(true)}
          className="text-action-primary hover:underline"
        >
          {t('auth.resendCode')}
        </button>
      </div>

      <Button
        type="submit"
        size="lg"
        className="w-full"
        disabled={verifyMutation.isPending}
      >
        {t('auth.submit')}
      </Button>
    </form>
  );
}
