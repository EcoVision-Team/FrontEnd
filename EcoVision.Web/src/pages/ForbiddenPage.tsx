import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Button } from '@/shared/ui';

export function ForbiddenPage() {
  const { t } = useTranslation();
  return (
    <div className="ecovision-shell-bg flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-status-error">
        403
      </p>
      <h1 className="mt-2 text-3xl font-semibold text-content-primary">
        {t('errors.forbiddenTitle')}
      </h1>
      <p className="mt-2 max-w-md text-sm text-content-secondary">
        {t('errors.forbiddenDescription')}
      </p>
      <Button asChild className="mt-6">
        <Link to="/">{t('nav.dashboard')}</Link>
      </Button>
    </div>
  );
}
