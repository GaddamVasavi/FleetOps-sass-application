import { describe, it, expect } from 'vitest';
import { analyticsBaseSchema } from '../validation/analyticsSchema';

describe('Analytics Validation Schema', () => {
  it('validates valid analytics form data', () => {
    const validData = {
      name: 'Sample Analytics Item',
      code: 'ANA-001',
      status: 'ACTIVE' as const,
      description: 'Enterprise test record description.'
    };
    const result = analyticsBaseSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('rejects invalid empty codes', () => {
    const invalidData = {
      name: 'Sample',
      code: '',
      status: 'ACTIVE' as const,
    };
    const result = analyticsBaseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
