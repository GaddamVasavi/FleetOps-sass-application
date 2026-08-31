import { describe, it, expect } from 'vitest';
import { warehousesBaseSchema } from '../validation/warehousesSchema';

describe('Warehouses Validation Schema', () => {
  it('validates valid warehouses form data', () => {
    const validData = {
      name: 'Sample Warehouses Item',
      code: 'WAR-001',
      status: 'ACTIVE' as const,
      description: 'Enterprise test record description.'
    };
    const result = warehousesBaseSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('rejects invalid empty codes', () => {
    const invalidData = {
      name: 'Sample',
      code: '',
      status: 'ACTIVE' as const,
    };
    const result = warehousesBaseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
