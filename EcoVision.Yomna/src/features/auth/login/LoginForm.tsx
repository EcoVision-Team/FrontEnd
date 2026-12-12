import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslation } from 'react-i18next'
import { ArrowRight } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../../../shared/ui/Button'
import { Checkbox } from '../../../shared/ui/Checkbox'
import { TextField } from '../../../shared/ui/TextField'
import { loginSchema, type LoginValues } from './login.schema'

export function LoginForm() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '', rememberMe: false },
  })

  const onSubmit = async (values: LoginValues) => {
    // TODO: هنستبدلها بـ useLogin() لما الـ endpoint يتأكد مع الـ Backend.
    console.log('Login form is valid', { email: values.email, rememberMe: values.rememberMe })
    navigate('/cover')
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <TextField
        label={t('auth.login.email')}
        type="email"
        dir="ltr"
        autoComplete="email"
        placeholder={t('auth.login.emailPlaceholder')}
        error={errors.email?.message ? t(errors.email.message) : undefined}
        {...register('email')}
      />

      <TextField
        label={t('auth.login.password')}
        type="password"
        autoComplete="current-password"
        placeholder={t('auth.login.passwordPlaceholder')}
        error={errors.password?.message ? t(errors.password.message) : undefined}
        {...register('password')}
      />

      <div className="flex items-center justify-between">
        <Checkbox label={t('auth.login.remember')} {...register('rememberMe')} />
        <a href="/forgot-password" className="text-xs text-brand hover:underline">
          {t('auth.login.forgot')}
        </a>
      </div>

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {t('auth.login.submit')}
        <ArrowRight size={16} aria-hidden className="rtl:rotate-180" />
      </Button>

      <p className="text-xs text-muted">
        {t('auth.login.newHere')}{' '}
        <Link to="/register" className="text-brand hover:underline">
          {t('auth.login.createAccount')}
        </Link>
      </p>
    </form>
  )
}