import { describe, it, expect } from 'vitest';
import { complianceBaseSchema } from '../validation/complianceSchema';

describe('Compliance Validation Schema', () => {
  it('validates valid compliance form data', () => {
    const validData = {
      name: 'Sample Compliance Item',
      code: 'COM-001',
      status: 'ACTIVE' as const,
      description: 'Enterprise test record description.'
    };
    const result = complianceBaseSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('rejects invalid empty codes', () => {
    const invalidData = {
      name: 'Sample',
      code: '',
      status: 'ACTIVE' as const,
    };
    const result = complianceBaseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
