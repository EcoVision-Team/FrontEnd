import { useTranslation } from 'react-i18next';
import {
  FactorForm,
  FactorsTable,
  useEmissionFactorsQuery,
} from '@/features/emission-factors';
import { usePreferencesStore } from '@/shared/hooks/usePreferencesStore';

export function EmissionFactorsPage() {
  const { t } = useTranslation();
  const locale = usePreferencesStore((s) => s.locale);
  const query = useEmissionFactorsQuery();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-[28px] font-semibold leading-[41px] text-content-primary">
          {t('emissionFactors.title')}
        </h1>
        <p className="text-sm text-content-secondary">
          {t('emissionFactors.subtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[1.8fr_1fr]">
        <FactorsTable
          factors={query.data?.items ?? []}
          locale={locale}
          isLoading={query.isLoading}
        />
        <FactorForm />
      </div>
    </div>
  );
}
