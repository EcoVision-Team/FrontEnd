import { z } from 'zod';

export const waterEntrySchema = z.object({
  date: z.string().min(1, 'Select date'),
  cubicMeters: z.coerce
    .number({ invalid_type_error: 'Enter water consumed (m³)' })
    .positive('Must be greater than 0'),
});

export type WaterEntryValues = z.infer<typeof waterEntrySchema>;
