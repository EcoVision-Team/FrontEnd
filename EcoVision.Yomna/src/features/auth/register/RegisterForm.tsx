import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslation } from 'react-i18next'
import { ArrowRight } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../../../shared/ui/Button'
import { Checkbox } from '../../../shared/ui/Checkbox'
import { TextField } from '../../../shared/ui/TextField'
import { registerSchema, type RegisterValues } from './register.schema'

export function RegisterForm() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      password: '',
      confirmPassword: '',
      terms: false,
    },
  })

  const err = (message?: string) => (message ? t(message) : undefined)

  const onSubmit = async (values: RegisterValues) => {
    // TODO: هنستبدلها بـ useRegister() لما الـ endpoint يتأكد مع الـ Backend.
    console.log('Register form is valid', { email: values.email, fullName: values.fullName })
    navigate('/verify-otp')
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <TextField
        label={t('auth.register.fullName')}
        autoComplete="name"
        placeholder={t('auth.register.fullNamePlaceholder')}
        error={err(errors.fullName?.message)}
        {...register('fullName')}
      />

      <TextField
        label={t('auth.register.phone')}
        type="tel"
        dir="ltr"
        autoComplete="tel"
        placeholder={t('auth.register.phonePlaceholder')}
        error={err(errors.phone?.message)}
        {...register('phone')}
      />

      <TextField
        label={t('auth.register.email')}
        type="email"
        dir="ltr"
        autoComplete="email"
        placeholder={t('auth.register.emailPlaceholder')}
        error={err(errors.email?.message)}
        {...register('email')}
      />

      <TextField
        label={t('auth.register.password')}
        type="password"
        autoComplete="new-password"
        placeholder={t('auth.register.passwordPlaceholder')}
        helperText={t('auth.register.passwordHint')}
        error={err(errors.password?.message)}
        {...register('password')}
      />

      <TextField
        label={t('auth.register.confirmPassword')}
        type="password"
        autoComplete="new-password"
        placeholder={t('auth.register.confirmPasswordPlaceholder')}
        error={err(errors.confirmPassword?.message)}
        {...register('confirmPassword')}
      />

      <div className="space-y-1">
        <Checkbox label={t('auth.register.terms')} {...register('terms')} />

        {errors.terms?.message && (
          <p className="text-xs text-danger">{t(errors.terms.message)}</p>
        )}
      </div>

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {t('auth.register.submit')}
        <ArrowRight size={16} aria-hidden className="rtl:rotate-180" />
      </Button>

      <p className="text-center text-xs text-muted">
        {t('auth.register.haveAccount')}{' '}
        <Link to="/login" className="text-brand hover:underline">
          {t('auth.register.signIn')}
        </Link>
      </p>
    </form>
  )
}