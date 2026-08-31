import { describe, it, expect } from 'vitest';
import { auditBaseSchema } from '../validation/auditSchema';

describe('Audit Validation Schema', () => {
  it('validates valid audit form data', () => {
    const validData = {
      name: 'Sample Audit Item',
      code: 'AUD-001',
      status: 'ACTIVE' as const,
      description: 'Enterprise test record description.'
    };
    const result = auditBaseSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('rejects invalid empty codes', () => {
    const invalidData = {
      name: 'Sample',
      code: '',
      status: 'ACTIVE' as const,
    };
    const result = auditBaseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
