import { describe, it, expect } from 'vitest';
import { fleetsBaseSchema } from '../validation/fleetsSchema';

describe('Fleets Validation Schema', () => {
  it('validates valid fleets form data', () => {
    const validData = {
      name: 'Sample Fleets Item',
      code: 'FLE-001',
      status: 'ACTIVE' as const,
      description: 'Enterprise test record description.'
    };
    const result = fleetsBaseSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('rejects invalid empty codes', () => {
    const invalidData = {
      name: 'Sample',
      code: '',
      status: 'ACTIVE' as const,
    };
    const result = fleetsBaseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
