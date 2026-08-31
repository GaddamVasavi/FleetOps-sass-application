import { describe, it, expect } from 'vitest';
import { documentsBaseSchema } from '../validation/documentsSchema';

describe('Documents Validation Schema', () => {
  it('validates valid documents form data', () => {
    const validData = {
      name: 'Sample Documents Item',
      code: 'DOC-001',
      status: 'ACTIVE' as const,
      description: 'Enterprise test record description.'
    };
    const result = documentsBaseSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('rejects invalid empty codes', () => {
    const invalidData = {
      name: 'Sample',
      code: '',
      status: 'ACTIVE' as const,
    };
    const result = documentsBaseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
