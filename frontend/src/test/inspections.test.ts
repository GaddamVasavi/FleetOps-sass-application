import { describe, it, expect } from 'vitest';
import { inspectionsBaseSchema } from '../validation/inspectionsSchema';

describe('Inspections Validation Schema', () => {
  it('validates valid inspections form data', () => {
    const validData = {
      name: 'Sample Inspections Item',
      code: 'INS-001',
      status: 'ACTIVE' as const,
      description: 'Enterprise test record description.'
    };
    const result = inspectionsBaseSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('rejects invalid empty codes', () => {
    const invalidData = {
      name: 'Sample',
      code: '',
      status: 'ACTIVE' as const,
    };
    const result = inspectionsBaseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
