import { describe, it, expect } from 'vitest';
import { incidentsBaseSchema } from '../validation/incidentsSchema';

describe('Incidents Validation Schema', () => {
  it('validates valid incidents form data', () => {
    const validData = {
      name: 'Sample Incidents Item',
      code: 'INC-001',
      status: 'ACTIVE' as const,
      description: 'Enterprise test record description.'
    };
    const result = incidentsBaseSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('rejects invalid empty codes', () => {
    const invalidData = {
      name: 'Sample',
      code: '',
      status: 'ACTIVE' as const,
    };
    const result = incidentsBaseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
