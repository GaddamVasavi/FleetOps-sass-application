import * as z from 'zod';

export const driversBaseSchema = z.object({
  name: z.string().min(2, 'Name must contain at least 2 characters').max(255),
  code: z.string().min(2, 'Identifier code is required').max(50),
  status: z.enum(['ACTIVE', 'INACTIVE', 'PENDING', 'ARCHIVED']).default('ACTIVE'),
  description: z.string().max(1000).optional(),
});

export const driversFilterSchema = z.object({
  search: z.string().optional(),
  status: z.string().optional(),
  page: z.number().int().nonnegative().default(0),
  size: z.number().int().positive().default(20),
});

export type DriversFormData = z.infer<typeof driversBaseSchema>;
export type DriversFilterParams = z.infer<typeof driversFilterSchema>;
