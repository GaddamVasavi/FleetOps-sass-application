import { describe, it, expect } from 'vitest';
import { authBaseSchema } from '../validation/authSchema';

describe('Auth Validation Schema', () => {
  it('validates valid auth form data', () => {
    const validData = {
      name: 'Sample Auth Item',
      code: 'AUT-001',
      status: 'ACTIVE' as const,
      description: 'Enterprise test record description.'
    };
    const result = authBaseSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('rejects invalid empty codes', () => {
    const invalidData = {
      name: 'Sample',
      code: '',
      status: 'ACTIVE' as const,
    };
    const result = authBaseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
