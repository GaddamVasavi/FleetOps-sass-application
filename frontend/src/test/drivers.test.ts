import { describe, it, expect } from 'vitest';
import { driversBaseSchema } from '../validation/driversSchema';

describe('Drivers Validation Schema', () => {
  it('validates valid drivers form data', () => {
    const validData = {
      name: 'Sample Drivers Item',
      code: 'DRI-001',
      status: 'ACTIVE' as const,
      description: 'Enterprise test record description.'
    };
    const result = driversBaseSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('rejects invalid empty codes', () => {
    const invalidData = {
      name: 'Sample',
      code: '',
      status: 'ACTIVE' as const,
    };
    const result = driversBaseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
