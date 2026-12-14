import { z } from 'zod';

export const establishmentSchema = z.object({
  name: z.string().min(2, 'Enter establishment name'),
  type: z.string().min(2, 'Select establishment type'),
  city: z.string().min(2, 'Enter city'),
  areaM2: z.coerce.number().positive('Area must be greater than 0'),
  occupants: z.coerce.number().int().positive('Occupants must be at least 1'),
});

export type EstablishmentValues = z.infer<typeof establishmentSchema>;
