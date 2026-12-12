import { useTranslation } from 'react-i18next'
import { EstablishmentForm } from '../features/auth'
import { AuthLayout } from '../shared/layout/AuthLayout'

export default function EstablishmentPage() {
  const { t } = useTranslation()

  return (
    <AuthLayout title={t('auth.establishment.title')} subtitle={t('auth.establishment.subtitle')}>
      <EstablishmentForm />
    </AuthLayout>
  )
}