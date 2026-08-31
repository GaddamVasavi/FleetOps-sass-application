import { describe, it, expect } from 'vitest';
import { fuelBaseSchema } from '../validation/fuelSchema';

describe('Fuel Validation Schema', () => {
  it('validates valid fuel form data', () => {
    const validData = {
      name: 'Sample Fuel Item',
      code: 'FUE-001',
      status: 'ACTIVE' as const,
      description: 'Enterprise test record description.'
    };
    const result = fuelBaseSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('rejects invalid empty codes', () => {
    const invalidData = {
      name: 'Sample',
      code: '',
      status: 'ACTIVE' as const,
    };
    const result = fuelBaseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
