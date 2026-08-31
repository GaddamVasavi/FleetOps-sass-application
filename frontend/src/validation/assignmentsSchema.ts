import * as z from 'zod';

export const assignmentsBaseSchema = z.object({
  name: z.string().min(2, 'Name must contain at least 2 characters').max(255),
  code: z.string().min(2, 'Identifier code is required').max(50),
  status: z.enum(['ACTIVE', 'INACTIVE', 'PENDING', 'ARCHIVED']).default('ACTIVE'),
  description: z.string().max(1000).optional(),
});

export const assignmentsFilterSchema = z.object({
  search: z.string().optional(),
  status: z.string().optional(),
  page: z.number().int().nonnegative().default(0),
  size: z.number().int().positive().default(20),
});

export type AssignmentsFormData = z.infer<typeof assignmentsBaseSchema>;
export type AssignmentsFilterParams = z.infer<typeof assignmentsFilterSchema>;
