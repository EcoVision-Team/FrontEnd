import { z } from 'zod'

export const establishmentTypes = [
  'university',
  'school',
  'hospital',
  'office',
  'factory',
  'other',
] as const

const positiveNumber = (message: string) =>
  z
    .string()
    .trim()
    .refine((v) => /^\d[\d,]*$/.test(v) && Number(v.replace(/,/g, '')) > 0, message)

export const establishmentSchema = z.object({
  name: z.string().trim().min(1, 'auth.establishment.errors.nameRequired'),
  type: z.enum(establishmentTypes),
  city: z.string().trim().min(1, 'auth.establishment.errors.cityRequired'),
  area: positiveNumber('auth.establishment.errors.areaInvalid'),
  occupants: positiveNumber('auth.establishment.errors.occupantsInvalid'),
})

export type EstablishmentValues = z.infer<typeof establishmentSchema>