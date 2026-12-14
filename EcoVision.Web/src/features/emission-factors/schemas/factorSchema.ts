import { z } from 'zod';

export const emissionFactorSchema = z.object({
  utility: z.enum(['electricity', 'water', 'food', 'smoke']),
  name: z.string().min(3, 'Enter factor name'),
  value: z.coerce
    .number({ invalid_type_error: 'Enter factor value' })
    .positive('Factor must be positive'),
  unit: z.string().min(2, 'Enter unit'),
  source: z.string().min(3, 'Enter source reference'),
  effectiveFrom: z.string().min(1, 'Select effective date'),
});

export type EmissionFactorValues = z.infer<typeof emissionFactorSchema>;
