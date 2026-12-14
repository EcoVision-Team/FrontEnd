import * as React from 'react';
import { RefreshCw } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { env } from '@/shared/config/env';
import { usePreferencesStore } from '@/shared/hooks/usePreferencesStore';
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui';

export function GrafanaPanel({
  uid,
  slug,
  panelId,
  title,
  fromEpoch = 1761955200000,
  toEpoch = 1763856000000,
  height = 280,
}: {
  uid: string;
  slug: string;
  panelId: number;
  title: string;
  fromEpoch?: number;
  toEpoch?: number;
  height?: number;
}) {
  const { t } = useTranslation();
  const theme = usePreferencesStore((s) => s.theme);
  const [hasError, setHasError] = React.useState(env.useMocks);
  const [attempt, setAttempt] = React.useState(0);

  const src = `${env.grafanaBaseUrl}/d-solo/${uid}/${slug}?panelId=${panelId}&from=${fromEpoch}&to=${toEpoch}&theme=${theme}&_=${attempt}`;

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between gap-3">
        <div>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{t('analytics.grafanaTitle')}</CardDescription>
        </div>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            setHasError(false);
            setAttempt((a) => a + 1);
          }}
        >
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t('common.retry')}</span>
        </Button>
      </CardHeader>
      <CardContent>
        {hasError ? (
          <div className="flex flex-col items-center justify-center rounded-control border border-dashed border-border bg-surface-raised/60 px-6 py-10 text-center">
            <p className="text-sm font-medium text-content-primary">
              {t('analytics.grafanaTitle')}
            </p>
            <p className="mt-1 max-w-md text-xs text-content-secondary">
              {t('analytics.grafanaUnavailable')}
            </p>
            <code className="mt-3 rounded bg-surface-card px-2.5 py-1 text-[11px] text-content-secondary">
              {src}
            </code>
          </div>
        ) : (
          <iframe
            title={title}
            src={src}
            style={{ height }}
            className="w-full rounded-control border border-border-subtle bg-transparent"
            onError={() => setHasError(true)}
          />
        )}
      </CardContent>
    </Card>
  );
}
