import { z } from "zod";

export const publicServiceSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  slug: z.string(),
  short_description: z.string(),
  full_description: z.string(),
  format: z.string(),
  duration_minutes: z.number().nullable(),
  price_amount: z.number().nullable(),
  currency: z.string().nullable(),
  price_unit: z.string(),
  platform: z.string(),
  location: z.string(),
  notes: z.string(),
});
