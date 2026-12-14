import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Button } from '@/shared/ui';

export function NotFoundPage() {
  const { t } = useTranslation();
  return (
    <div className="ecovision-shell-bg flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-action-primary">
        404
      </p>
      <h1 className="mt-2 text-3xl font-semibold text-content-primary">
        {t('errors.notFoundTitle')}
      </h1>
      <p className="mt-2 max-w-md text-sm text-content-secondary">
        {t('errors.notFoundDescription')}
      </p>
      <Button asChild className="mt-6">
        <Link to="/">{t('nav.dashboard')}</Link>
      </Button>
    </div>
  );
}
