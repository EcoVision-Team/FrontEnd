import { z } from 'zod'

export const registerSchema = z
  .object({
    fullName: z.string().trim().min(1, 'auth.register.errors.fullNameRequired'),
    phone: z
      .string()
      .trim()
      .min(1, 'auth.register.errors.phoneRequired')
      .regex(/^\+?[0-9\s-]{7,15}$/, 'auth.register.errors.phoneInvalid'),
    email: z
      .string()
      .min(1, 'auth.login.errors.emailRequired')
      .email('auth.login.errors.emailInvalid'),
    password: z
      .string()
      .min(8, 'auth.register.errors.passwordShort')
      .regex(/\d/, 'auth.register.errors.passwordNumber'),
    confirmPassword: z.string().min(1, 'auth.register.errors.confirmRequired'),
    terms: z.boolean().refine((v) => v, 'auth.register.errors.termsRequired'),
  })
  .refine((d) => d.password === d.confirmPassword, {
    path: ['confirmPassword'],
    message: 'auth.register.errors.mismatch',
  })

export type RegisterValues = z.infer<typeof registerSchema>