import { describe, it, expect } from 'vitest';
import { notificationsBaseSchema } from '../validation/notificationsSchema';

describe('Notifications Validation Schema', () => {
  it('validates valid notifications form data', () => {
    const validData = {
      name: 'Sample Notifications Item',
      code: 'NOT-001',
      status: 'ACTIVE' as const,
      description: 'Enterprise test record description.'
    };
    const result = notificationsBaseSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('rejects invalid empty codes', () => {
    const invalidData = {
      name: 'Sample',
      code: '',
      status: 'ACTIVE' as const,
    };
    const result = notificationsBaseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
