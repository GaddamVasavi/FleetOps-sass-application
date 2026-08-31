import { describe, it, expect } from 'vitest';
import { vehiclesBaseSchema } from '../validation/vehiclesSchema';

describe('Vehicles Validation Schema', () => {
  it('validates valid vehicles form data', () => {
    const validData = {
      name: 'Sample Vehicles Item',
      code: 'VEH-001',
      status: 'ACTIVE' as const,
      description: 'Enterprise test record description.'
    };
    const result = vehiclesBaseSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('rejects invalid empty codes', () => {
    const invalidData = {
      name: 'Sample',
      code: '',
      status: 'ACTIVE' as const,
    };
    const result = vehiclesBaseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
