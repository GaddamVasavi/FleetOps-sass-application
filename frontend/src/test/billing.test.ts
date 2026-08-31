import { describe, it, expect } from 'vitest';
import { billingBaseSchema } from '../validation/billingSchema';

describe('Billing Validation Schema', () => {
  it('validates valid billing form data', () => {
    const validData = {
      name: 'Sample Billing Item',
      code: 'BIL-001',
      status: 'ACTIVE' as const,
      description: 'Enterprise test record description.'
    };
    const result = billingBaseSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('rejects invalid empty codes', () => {
    const invalidData = {
      name: 'Sample',
      code: '',
      status: 'ACTIVE' as const,
    };
    const result = billingBaseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
