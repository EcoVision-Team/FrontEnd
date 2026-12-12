import { z } from 'zod'

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'auth.login.errors.emailRequired')
    .email('auth.login.errors.emailInvalid'),
  password: z.string().min(1, 'auth.login.errors.passwordRequired'),
  rememberMe: z.boolean(),
})

export type LoginValues = z.infer<typeof loginSchema>