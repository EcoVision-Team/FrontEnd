import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslation } from 'react-i18next'
import { ArrowLeft } from 'lucide-react'
import { Button } from '../../../shared/ui/Button'
import { OtpInput } from '../../../shared/ui/OtpInput'
import { otpSchema, type OtpValues } from './otp.schema'
import { Link, useNavigate } from 'react-router-dom'

export function OtpForm() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<OtpValues>({
    resolver: zodResolver(otpSchema),
    defaultValues: { code: '' },
  })

  const onSubmit = async (values: OtpValues) => {
    // TODO: هنستبدلها بـ useVerifyOtp() لما الـ endpoint يتأكد مع الـ Backend.
    console.log('OTP form is valid', { codeLength: values.code.length })
    navigate('/establishment')
  }

  const onResend = () => {
    // TODO: إعادة إرسال الكود لما الـ endpoint يتأكد.
    console.log('Resend code')
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-8">
      <Controller
        name="code"
        control={control}
        render={({ field }) => (
          <OtpInput
            label={t('auth.otp.codeLabel')}
            value={field.value}
            onChange={field.onChange}
            error={errors.code?.message ? t(errors.code.message) : undefined}
          />
        )}
      />

      <div className="flex items-center justify-between text-xs">
        <Link to="/register" className="inline-flex items-center gap-1.5 text-muted hover:text-ink">
          <ArrowLeft size={14} aria-hidden className="rtl:rotate-180" />
          {t('auth.otp.back')}
        </Link>
        <button type="button" onClick={onResend} className="text-muted hover:text-ink">
          {t('auth.otp.resend')}
        </button>
      </div>

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {t('auth.otp.submit')}
      </Button>
    </form>
  )
}