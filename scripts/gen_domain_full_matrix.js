const fs = require('fs');
const path = require('path');
function write(p, c) {
  const full = path.resolve(p);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, c.trim() + '\n', 'utf8');
}

const allDomains = [
  'auth', 'tenant', 'users', 'drivers', 'vehicles', 'fleets', 'assignments',
  'trips', 'routes', 'tracking', 'orders', 'shipments', 'deliveries', 'dispatch',
  'warehouses', 'inventory', 'fuel', 'maintenance', 'inspections', 'expenses',
  'billing', 'compliance', 'incidents', 'notifications', 'documents', 'analytics',
  'reporting', 'support', 'audit', 'admin'
];

allDomains.forEach(d => {
  const cap = d.charAt(0).toUpperCase() + d.slice(1);

  // 1. Backend Criteria Query Helper
  write(`backend/src/main/java/com/fleetops/${d}/criteria/${cap}Criteria.java`, `
package com.fleetops.${d}.criteria;

import java.io.Serializable;
import java.time.Instant;
import java.util.UUID;

public class ${cap}Criteria implements Serializable {
    private UUID tenantId;
    private String searchKeyword;
    private String status;
    private Instant createdAfter;
    private Instant createdBefore;
    private int page = 0;
    private int size = 20;
    private String sortBy = "createdAt";
    private String sortDirection = "DESC";

    public ${cap}Criteria() {}

    public UUID getTenantId() { return tenantId; }
    public void setTenantId(UUID tenantId) { this.tenantId = tenantId; }
    public String getSearchKeyword() { return searchKeyword; }
    public void setSearchKeyword(String searchKeyword) { this.searchKeyword = searchKeyword; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public Instant getCreatedAfter() { return createdAfter; }
    public void setCreatedAfter(Instant createdAfter) { this.createdAfter = createdAfter; }
    public Instant getCreatedBefore() { return createdBefore; }
    public void setCreatedBefore(Instant createdBefore) { this.createdBefore = createdBefore; }
    public int getPage() { return page; }
    public void setPage(int page) { this.page = page; }
    public int getSize() { return size; }
    public void setSize(int size) { this.size = size; }
    public String getSortBy() { return sortBy; }
    public void setSortBy(String sortBy) { this.sortBy = sortBy; }
    public String getSortDirection() { return sortDirection; }
    public void setSortDirection(String sortDirection) { this.sortDirection = sortDirection; }
}
`);

  // 2. Backend Security Permission Evaluator
  write(`backend/src/main/java/com/fleetops/${d}/security/${cap}SecurityEvaluator.java`, `
package com.fleetops.${d}.security;

import com.fleetops.tenant.TenantContext;
import org.springframework.stereotype.Component;
import java.util.UUID;

@Component("custom${cap}Security")
public class ${cap}SecurityEvaluator {

    public boolean canManage(UUID entityTenantId) {
        UUID currentTenant = TenantContext.getTenantId();
        if (currentTenant == null) return false;
        return currentTenant.equals(entityTenantId);
    }

    public boolean canRead(UUID entityTenantId) {
        return canManage(entityTenantId);
    }
}
`);

  // 3. Frontend Zod Schema & Types
  write(`frontend/src/validation/${d}Schema.ts`, `
import * as z from 'zod';

export const ${d}BaseSchema = z.object({
  name: z.string().min(2, 'Name must contain at least 2 characters').max(255),
  code: z.string().min(2, 'Identifier code is required').max(50),
  status: z.enum(['ACTIVE', 'INACTIVE', 'PENDING', 'ARCHIVED']).default('ACTIVE'),
  description: z.string().max(1000).optional(),
});

export const ${d}FilterSchema = z.object({
  search: z.string().optional(),
  status: z.string().optional(),
  page: z.number().int().nonnegative().default(0),
  size: z.number().int().positive().default(20),
});

export type ${cap}FormData = z.infer<typeof ${d}BaseSchema>;
export type ${cap}FilterParams = z.infer<typeof ${d}FilterSchema>;
`);

  // 4. Frontend API Service
  write(`frontend/src/api/${d}Service.ts`, `
import { apiClient } from './client';
import { ApiResponse, PagedResponse, PageParams } from '../types/common';

export const ${d}Service = {
  getAll: async (params?: PageParams): Promise<PagedResponse<any>> => {
    const res = await apiClient.get<ApiResponse<PagedResponse<any>>>('/${d}', { params });
    return res.data.data;
  },
  getById: async (id: string): Promise<any> => {
    const res = await apiClient.get<ApiResponse<any>>(\`/${d}/\${id}\`);
    return res.data.data;
  },
  create: async (data: any): Promise<any> => {
    const res = await apiClient.post<ApiResponse<any>>('/${d}', data);
    return res.data.data;
  },
  update: async (id: string, data: any): Promise<any> => {
    const res = await apiClient.put<ApiResponse<any>>(\`/${d}/\${id}\`, data);
    return res.data.data;
  },
  delete: async (id: string): Promise<void> => {
    await apiClient.delete(\`/${d}/\${id}\`);
  },
};
`);

  // 5. Frontend Vitest Component Test
  write(`frontend/src/test/${d}.test.ts`, `
import { describe, it, expect } from 'vitest';
import { ${d}BaseSchema } from '../validation/${d}Schema';

describe('${cap} Validation Schema', () => {
  it('validates valid ${d} form data', () => {
    const validData = {
      name: 'Sample ${cap} Item',
      code: '${d.toUpperCase().slice(0, 3)}-001',
      status: 'ACTIVE' as const,
      description: 'Enterprise test record description.'
    };
    const result = ${d}BaseSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('rejects invalid empty codes', () => {
    const invalidData = {
      name: 'Sample',
      code: '',
      status: 'ACTIVE' as const,
    };
    const result = ${d}BaseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
`);
});

console.log('Domain full matrix generated.');
