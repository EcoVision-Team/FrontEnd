import { useTranslation } from 'react-i18next';

export function TipBanner({ tip }: { tip: string }) {
  const { t } = useTranslation();
  return (
    <section
      aria-label="Daily energy recommendation"
      className="relative overflow-hidden rounded-card border border-border bg-surface-card p-5 shadow-md"
    >
      <img
        src="/assets/smoke-texture.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20 dark:opacity-65"
      />
      <div className="relative z-10 flex flex-col gap-2.5">
        <p className="text-xl font-semibold leading-8 text-content-primary sm:text-2xl">
          {tip}
        </p>
        <p className="text-[13px] leading-[19px] text-content-secondary">
          {t('dashboard.tipLabel')}
        </p>
      </div>
    </section>
  );
}
