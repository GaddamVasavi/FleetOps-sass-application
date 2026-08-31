import { describe, it, expect } from 'vitest';
import { routesBaseSchema } from '../validation/routesSchema';

describe('Routes Validation Schema', () => {
  it('validates valid routes form data', () => {
    const validData = {
      name: 'Sample Routes Item',
      code: 'ROU-001',
      status: 'ACTIVE' as const,
      description: 'Enterprise test record description.'
    };
    const result = routesBaseSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('rejects invalid empty codes', () => {
    const invalidData = {
      name: 'Sample',
      code: '',
      status: 'ACTIVE' as const,
    };
    const result = routesBaseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
