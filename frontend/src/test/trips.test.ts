import { describe, it, expect } from 'vitest';
import { tripsBaseSchema } from '../validation/tripsSchema';

describe('Trips Validation Schema', () => {
  it('validates valid trips form data', () => {
    const validData = {
      name: 'Sample Trips Item',
      code: 'TRI-001',
      status: 'ACTIVE' as const,
      description: 'Enterprise test record description.'
    };
    const result = tripsBaseSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('rejects invalid empty codes', () => {
    const invalidData = {
      name: 'Sample',
      code: '',
      status: 'ACTIVE' as const,
    };
    const result = tripsBaseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
