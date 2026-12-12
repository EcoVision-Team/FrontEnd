import { z } from 'zod'

export const otpSchema = z.object({
  code: z.string().regex(/^\d{5}$/, 'auth.otp.errors.codeInvalid'),
})

export type OtpValues = z.infer<typeof otpSchema>