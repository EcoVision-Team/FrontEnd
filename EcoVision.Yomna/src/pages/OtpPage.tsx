import { useTranslation } from 'react-i18next'
import { OtpForm } from '../features/auth'
import { AuthLayout } from '../shared/layout/AuthLayout'

export default function OtpPage() {
  const { t } = useTranslation()

  return (
    <AuthLayout title={t('auth.otp.title')} subtitle={t('auth.otp.subtitle')}>
      <OtpForm />
    </AuthLayout>
  )
}