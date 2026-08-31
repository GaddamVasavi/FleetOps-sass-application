import * as z from 'zod';

export const trackingBaseSchema = z.object({
  name: z.string().min(2, 'Name must contain at least 2 characters').max(255),
  code: z.string().min(2, 'Identifier code is required').max(50),
  status: z.enum(['ACTIVE', 'INACTIVE', 'PENDING', 'ARCHIVED']).default('ACTIVE'),
  description: z.string().max(1000).optional(),
});

export const trackingFilterSchema = z.object({
  search: z.string().optional(),
  status: z.string().optional(),
  page: z.number().int().nonnegative().default(0),
  size: z.number().int().positive().default(20),
});

export type TrackingFormData = z.infer<typeof trackingBaseSchema>;
export type TrackingFilterParams = z.infer<typeof trackingFilterSchema>;
