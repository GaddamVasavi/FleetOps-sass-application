import { describe, it, expect } from 'vitest';
import { deliveriesBaseSchema } from '../validation/deliveriesSchema';

describe('Deliveries Validation Schema', () => {
  it('validates valid deliveries form data', () => {
    const validData = {
      name: 'Sample Deliveries Item',
      code: 'DEL-001',
      status: 'ACTIVE' as const,
      description: 'Enterprise test record description.'
    };
    const result = deliveriesBaseSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('rejects invalid empty codes', () => {
    const invalidData = {
      name: 'Sample',
      code: '',
      status: 'ACTIVE' as const,
    };
    const result = deliveriesBaseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
