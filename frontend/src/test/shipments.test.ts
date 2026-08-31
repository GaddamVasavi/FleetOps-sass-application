import { describe, it, expect } from 'vitest';
import { shipmentsBaseSchema } from '../validation/shipmentsSchema';

describe('Shipments Validation Schema', () => {
  it('validates valid shipments form data', () => {
    const validData = {
      name: 'Sample Shipments Item',
      code: 'SHI-001',
      status: 'ACTIVE' as const,
      description: 'Enterprise test record description.'
    };
    const result = shipmentsBaseSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('rejects invalid empty codes', () => {
    const invalidData = {
      name: 'Sample',
      code: '',
      status: 'ACTIVE' as const,
    };
    const result = shipmentsBaseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
