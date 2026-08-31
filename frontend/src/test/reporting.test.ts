import { describe, it, expect } from 'vitest';
import { reportingBaseSchema } from '../validation/reportingSchema';

describe('Reporting Validation Schema', () => {
  it('validates valid reporting form data', () => {
    const validData = {
      name: 'Sample Reporting Item',
      code: 'REP-001',
      status: 'ACTIVE' as const,
      description: 'Enterprise test record description.'
    };
    const result = reportingBaseSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('rejects invalid empty codes', () => {
    const invalidData = {
      name: 'Sample',
      code: '',
      status: 'ACTIVE' as const,
    };
    const result = reportingBaseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
