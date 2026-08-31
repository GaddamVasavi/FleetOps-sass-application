import { describe, it, expect } from 'vitest';
import { dispatchBaseSchema } from '../validation/dispatchSchema';

describe('Dispatch Validation Schema', () => {
  it('validates valid dispatch form data', () => {
    const validData = {
      name: 'Sample Dispatch Item',
      code: 'DIS-001',
      status: 'ACTIVE' as const,
      description: 'Enterprise test record description.'
    };
    const result = dispatchBaseSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('rejects invalid empty codes', () => {
    const invalidData = {
      name: 'Sample',
      code: '',
      status: 'ACTIVE' as const,
    };
    const result = dispatchBaseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
