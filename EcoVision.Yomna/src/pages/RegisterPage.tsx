import { useTranslation } from 'react-i18next'
import { RegisterForm } from '../features/auth'
import { AuthLayout } from '../shared/layout/AuthLayout'

export default function RegisterPage() {
  const { t } = useTranslation()

  return (
    <AuthLayout
      title={t('auth.register.title')}
      subtitle={t('auth.register.subtitle')}
      offsetTop="clamp(0px, 8vh, 64px)"
    >
      <RegisterForm />
    </AuthLayout>
  )
}