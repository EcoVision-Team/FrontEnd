import { z } from 'zod';

export const meterReadingSchema = z.object({
  date: z.string().min(1, 'Select reading date'),
  meterKwh: z.coerce
    .number({ invalid_type_error: 'Enter a valid number' })
    .nonnegative('Reading cannot be negative'),
  zone: z.string().min(1, 'Select facility zone'),
  notes: z.string().max(240, 'Keep notes under 240 characters').optional(),
});

export const utilityBillSchema = z.object({
  billingMonth: z.string().min(1, 'Select billing month'),
  totalUsage: z.coerce
    .number({ invalid_type_error: 'Enter total kWh' })
    .positive('Total kWh must be greater than 0'),
  amountEgp: z.coerce
    .number({ invalid_type_error: 'Enter bill amount in EGP' })
    .positive('Bill amount must be greater than 0'),
});

export type MeterReadingValues = z.infer<typeof meterReadingSchema>;
export type UtilityBillValues = z.infer<typeof utilityBillSchema>;
