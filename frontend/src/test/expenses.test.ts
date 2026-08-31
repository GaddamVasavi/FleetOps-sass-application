import { describe, it, expect } from 'vitest';
import { expensesBaseSchema } from '../validation/expensesSchema';

describe('Expenses Validation Schema', () => {
  it('validates valid expenses form data', () => {
    const validData = {
      name: 'Sample Expenses Item',
      code: 'EXP-001',
      status: 'ACTIVE' as const,
      description: 'Enterprise test record description.'
    };
    const result = expensesBaseSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('rejects invalid empty codes', () => {
    const invalidData = {
      name: 'Sample',
      code: '',
      status: 'ACTIVE' as const,
    };
    const result = expensesBaseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
