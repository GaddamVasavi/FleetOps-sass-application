import { describe, it, expect } from 'vitest';
import { maintenanceBaseSchema } from '../validation/maintenanceSchema';

describe('Maintenance Validation Schema', () => {
  it('validates valid maintenance form data', () => {
    const validData = {
      name: 'Sample Maintenance Item',
      code: 'MAI-001',
      status: 'ACTIVE' as const,
      description: 'Enterprise test record description.'
    };
    const result = maintenanceBaseSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('rejects invalid empty codes', () => {
    const invalidData = {
      name: 'Sample',
      code: '',
      status: 'ACTIVE' as const,
    };
    const result = maintenanceBaseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
