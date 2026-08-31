import { describe, it, expect } from 'vitest';
import { adminBaseSchema } from '../validation/adminSchema';

describe('Admin Validation Schema', () => {
  it('validates valid admin form data', () => {
    const validData = {
      name: 'Sample Admin Item',
      code: 'ADM-001',
      status: 'ACTIVE' as const,
      description: 'Enterprise test record description.'
    };
    const result = adminBaseSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('rejects invalid empty codes', () => {
    const invalidData = {
      name: 'Sample',
      code: '',
      status: 'ACTIVE' as const,
    };
    const result = adminBaseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
