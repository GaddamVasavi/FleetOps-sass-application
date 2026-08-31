import { describe, it, expect } from 'vitest';
import { tenantBaseSchema } from '../validation/tenantSchema';

describe('Tenant Validation Schema', () => {
  it('validates valid tenant form data', () => {
    const validData = {
      name: 'Sample Tenant Item',
      code: 'TEN-001',
      status: 'ACTIVE' as const,
      description: 'Enterprise test record description.'
    };
    const result = tenantBaseSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('rejects invalid empty codes', () => {
    const invalidData = {
      name: 'Sample',
      code: '',
      status: 'ACTIVE' as const,
    };
    const result = tenantBaseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
