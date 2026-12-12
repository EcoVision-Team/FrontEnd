import { useTranslation } from 'react-i18next'
import { LoginForm } from '../features/auth'
import { AuthLayout } from '../shared/layout/AuthLayout'

export default function LoginPage() {
  const { t } = useTranslation()

  return (
    <AuthLayout
      overline={t('auth.login.overline')}
      title={t('auth.login.title')}
      subtitle={t('auth.login.subtitle')}
      footer={t('auth.login.secure')}
    >
      <LoginForm />
    </AuthLayout>
  )
}