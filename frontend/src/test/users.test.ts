import { describe, it, expect } from 'vitest';
import { usersBaseSchema } from '../validation/usersSchema';

describe('Users Validation Schema', () => {
  it('validates valid users form data', () => {
    const validData = {
      name: 'Sample Users Item',
      code: 'USE-001',
      status: 'ACTIVE' as const,
      description: 'Enterprise test record description.'
    };
    const result = usersBaseSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('rejects invalid empty codes', () => {
    const invalidData = {
      name: 'Sample',
      code: '',
      status: 'ACTIVE' as const,
    };
    const result = usersBaseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
