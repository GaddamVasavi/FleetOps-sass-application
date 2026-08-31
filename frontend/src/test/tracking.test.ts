import { describe, it, expect } from 'vitest';
import { trackingBaseSchema } from '../validation/trackingSchema';

describe('Tracking Validation Schema', () => {
  it('validates valid tracking form data', () => {
    const validData = {
      name: 'Sample Tracking Item',
      code: 'TRA-001',
      status: 'ACTIVE' as const,
      description: 'Enterprise test record description.'
    };
    const result = trackingBaseSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('rejects invalid empty codes', () => {
    const invalidData = {
      name: 'Sample',
      code: '',
      status: 'ACTIVE' as const,
    };
    const result = trackingBaseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
