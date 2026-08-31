import { describe, it, expect } from 'vitest';
import { assignmentsBaseSchema } from '../validation/assignmentsSchema';

describe('Assignments Validation Schema', () => {
  it('validates valid assignments form data', () => {
    const validData = {
      name: 'Sample Assignments Item',
      code: 'ASS-001',
      status: 'ACTIVE' as const,
      description: 'Enterprise test record description.'
    };
    const result = assignmentsBaseSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('rejects invalid empty codes', () => {
    const invalidData = {
      name: 'Sample',
      code: '',
      status: 'ACTIVE' as const,
    };
    const result = assignmentsBaseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
