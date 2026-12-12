import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslation } from 'react-i18next'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../../../shared/ui/Button'
import { SelectField } from '../../../shared/ui/SelectField'
import { TextField } from '../../../shared/ui/TextField'
import {
  establishmentSchema,
  establishmentTypes,
  type EstablishmentValues,
} from './establishment.schema'

export function EstablishmentForm() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<EstablishmentValues>({
    resolver: zodResolver(establishmentSchema),
    defaultValues: { name: '', type: 'university', city: '', area: '', occupants: '' },
  })

  const err = (message?: string) => (message ? t(message) : undefined)

  const onSubmit = async (values: EstablishmentValues) => {
    // TODO: هنستبدلها بـ useCreateEstablishment() لما الـ endpoint يتأكد مع الـ Backend.
    console.log('Establishment form is valid', { name: values.name, type: values.type })
    navigate('/cover')
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <TextField
        label={t('auth.establishment.name')}
        autoComplete="organization"
        placeholder={t('auth.establishment.namePlaceholder')}
        error={err(errors.name?.message)}
        {...register('name')}
      />

      <SelectField
        label={t('auth.establishment.type')}
        error={err(errors.type?.message)}
        {...register('type')}
      >
        {establishmentTypes.map((type) => (
          <option key={type} value={type} className="bg-card text-ink">
            {t(`auth.establishment.types.${type}`)}
          </option>
        ))}
      </SelectField>

      <TextField
        label={t('auth.establishment.city')}
        autoComplete="address-level2"
        placeholder={t('auth.establishment.cityPlaceholder')}
        error={err(errors.city?.message)}
        {...register('city')}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <TextField
          label={t('auth.establishment.area')}
          inputMode="numeric"
          dir="ltr"
          placeholder={t('auth.establishment.areaPlaceholder')}
          error={err(errors.area?.message)}
          {...register('area')}
        />
        <TextField
          label={t('auth.establishment.occupants')}
          inputMode="numeric"
          dir="ltr"
          placeholder={t('auth.establishment.occupantsPlaceholder')}
          error={err(errors.occupants?.message)}
          {...register('occupants')}
        />
      </div>

      <Button type="submit" className="mt-2 w-full" disabled={isSubmitting}>
        {t('auth.establishment.submit')}
        <ArrowRight size={16} aria-hidden className="rtl:rotate-180" />
      </Button>

      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs text-muted">
        <Link to="/register" className="inline-flex items-center gap-1.5 hover:text-ink">
          <ArrowLeft size={14} aria-hidden className="rtl:rotate-180" />
          {t('auth.establishment.back')}
        </Link>
        <p>{t('auth.establishment.note')}</p>
      </div>
    </form>
  )
}