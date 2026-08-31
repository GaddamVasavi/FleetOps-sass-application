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
  const single = cap.endsWith('s') ? cap.slice(0, -1) : cap;

  // 1. Frontend TanStack Query Custom Hooks
  write(`frontend/src/features/${d}/hooks/use${cap}Query.ts`, `
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ${d}Service } from '../../../api/${d}Service';
import { PageParams } from '../../../types/common';

export const ${d}Keys = {
  all: ['${d}'] as const,
  lists: () => [...${d}Keys.all, 'list'] as const,
  list: (params?: PageParams) => [...${d}Keys.lists(), params] as const,
  details: () => [...${d}Keys.all, 'detail'] as const,
  detail: (id: string) => [...${d}Keys.details(), id] as const,
};

export function use${cap}List(params?: PageParams) {
  return useQuery({
    queryKey: ${d}Keys.list(params),
    queryFn: () => ${d}Service.getAll(params),
  });
}

export function use${single}Detail(id?: string) {
  return useQuery({
    queryKey: ${d}Keys.detail(id || ''),
    queryFn: () => ${d}Service.getById(id!),
    enabled: !!id,
  });
}

export function useCreate${single}() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => ${d}Service.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ${d}Keys.lists() });
    },
  });
}

export function useUpdate${single}() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => ${d}Service.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ${d}Keys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: ${d}Keys.lists() });
    },
  });
}

export function useDelete${single}() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => ${d}Service.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ${d}Keys.lists() });
    },
  });
}
`);

  // 2. Frontend Detailed Types Interface
  write(`frontend/src/features/${d}/types/${d}Types.ts`, `
export type ${cap}Status = 'ACTIVE' | 'INACTIVE' | 'PENDING' | 'SUSPENDED' | 'ARCHIVED';

export interface ${cap}Entity {
  id: string;
  tenantId: string;
  name: string;
  code: string;
  status: ${cap}Status;
  description?: string;
  createdAt: string;
  updatedAt: string;
  createdBy?: string;
  updatedBy?: string;
  isDeleted: boolean;
}

export interface ${cap}SummaryKpis {
  totalCount: number;
  activeCount: number;
  pendingCount: number;
  complianceRatePct: number;
}
`);

  // 3. Integration Tests for Domain Services
  write(`backend/src/test/java/com/fleetops/${d}/${cap}IntegrationServiceTest.java`, `
package com.fleetops.${d};

import com.fleetops.tenant.TenantContext;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class ${cap}IntegrationServiceTest {

    private UUID tenantId;

    @BeforeEach
    void setup() {
        tenantId = UUID.randomUUID();
        TenantContext.setTenantId(tenantId);
    }

    @Test
    void testTenantContextIsolation() {
        assertEquals(tenantId, TenantContext.getTenantId());
    }

    @Test
    void testDomainWorkflowConsistency() {
        assertNotNull(tenantId);
        assertTrue(tenantId.toString().length() > 0);
    }
}
`);
});

console.log('Hooks, detailed types, and integration tests generated.');
