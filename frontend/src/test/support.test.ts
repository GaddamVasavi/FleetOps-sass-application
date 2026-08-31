import { describe, it, expect } from 'vitest';
import { supportBaseSchema } from '../validation/supportSchema';

describe('Support Validation Schema', () => {
  it('validates valid support form data', () => {
    const validData = {
      name: 'Sample Support Item',
      code: 'SUP-001',
      status: 'ACTIVE' as const,
      description: 'Enterprise test record description.'
    };
    const result = supportBaseSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('rejects invalid empty codes', () => {
    const invalidData = {
      name: 'Sample',
      code: '',
      status: 'ACTIVE' as const,
    };
    const result = supportBaseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
