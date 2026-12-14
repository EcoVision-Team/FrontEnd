import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { EstablishmentForm, useEstablishmentQuery } from '@/features/establishment';
import { usePreferencesStore } from '@/shared/hooks/usePreferencesStore';
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui';

export function SettingsPage() {
  const { t } = useTranslation();
  const {
    theme,
    setTheme,
    locale,
    setLocale,
    cameraModuleEnabled,
    setCameraModuleEnabled,
    waterModuleEnabled,
    setWaterModuleEnabled,
  } = usePreferencesStore();
  const estQuery = useEstablishmentQuery();
  const [estSaved, setEstSaved] = React.useState(false);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-[28px] font-semibold leading-[41px] text-content-primary">
          {t('settings.title')}
        </h1>
        <p className="text-sm text-content-secondary">{t('settings.subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <Card>
            <CardHeader>
              <CardTitle>{t('settings.appearance')}</CardTitle>
              <CardDescription>
                Switch between dark and light design-system themes.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex gap-3">
              <Button
                variant={theme === 'dark' ? 'primary' : 'secondary'}
                onClick={() => setTheme('dark')}
              >
                {t('common.darkTheme')}
              </Button>
              <Button
                variant={theme === 'light' ? 'primary' : 'secondary'}
                onClick={() => setTheme('light')}
              >
                {t('common.lightTheme')}
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t('settings.language')}</CardTitle>
              <CardDescription>
                English (LTR) and Arabic (RTL) interface switching.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex gap-3">
              <Button
                variant={locale === 'en' ? 'primary' : 'secondary'}
                onClick={() => setLocale('en')}
              >
                English (LTR)
              </Button>
              <Button
                variant={locale === 'ar' ? 'primary' : 'secondary'}
                onClick={() => setLocale('ar')}
              >
                العربية (RTL)
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t('settings.modules')}</CardTitle>
              <CardDescription>
                Control optional campus modules (Section 11.2 feature flags).
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <label className="flex cursor-pointer items-center justify-between gap-4 rounded-control border border-border-subtle bg-surface-raised px-4 py-3 text-sm">
                <span>{t('settings.cameraModule')}</span>
                <input
                  type="checkbox"
                  checked={cameraModuleEnabled}
                  onChange={(e) => setCameraModuleEnabled(e.target.checked)}
                  className="h-4 w-4 accent-[var(--action-primary)]"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between gap-4 rounded-control border border-border-subtle bg-surface-raised px-4 py-3 text-sm">
                <span>{t('settings.waterModule')}</span>
                <input
                  type="checkbox"
                  checked={waterModuleEnabled}
                  onChange={(e) => setWaterModuleEnabled(e.target.checked)}
                  className="h-4 w-4 accent-[var(--action-primary)]"
                />
              </label>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>{t('settings.establishmentProfile')}</CardTitle>
            <CardDescription>
              Area and occupants feed EUI and occupant intensity benchmarks.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {estSaved ? (
              <div
                className="mb-4 rounded-control border border-action-primary/40 bg-status-success-surface px-3 py-2 text-xs text-status-on-success-surface"
                role="status"
              >
                Establishment profile updated.
              </div>
            ) : null}
            {estQuery.data ? (
              <EstablishmentForm
                mode="settings"
                initialValues={estQuery.data}
                onSaved={() => setEstSaved(true)}
              />
            ) : null}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
