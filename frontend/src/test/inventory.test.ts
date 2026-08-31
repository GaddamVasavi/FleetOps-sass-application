import { describe, it, expect } from 'vitest';
import { inventoryBaseSchema } from '../validation/inventorySchema';

describe('Inventory Validation Schema', () => {
  it('validates valid inventory form data', () => {
    const validData = {
      name: 'Sample Inventory Item',
      code: 'INV-001',
      status: 'ACTIVE' as const,
      description: 'Enterprise test record description.'
    };
    const result = inventoryBaseSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('rejects invalid empty codes', () => {
    const invalidData = {
      name: 'Sample',
      code: '',
      status: 'ACTIVE' as const,
    };
    const result = inventoryBaseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
