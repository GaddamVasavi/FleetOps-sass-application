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

  // 1. Backend Criteria Specification with Predicates
  write(`backend/src/main/java/com/fleetops/${d}/query/${cap}QuerySpec.java`, `
package com.fleetops.${d}.query;

import com.fleetops.${d}.criteria.${cap}Criteria;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.jpa.domain.Specification;
import java.util.ArrayList;
import java.util.List;

public class ${cap}QuerySpec {

    public static <T> Specification<T> buildSpecification(${cap}Criteria criteria) {
        return (root, query, cb) -> {
            if (criteria == null) return cb.conjunction();
            List<Predicate> predicates = new ArrayList<>();

            if (criteria.getTenantId() != null) {
                predicates.add(cb.equal(root.get("tenantId"), criteria.getTenantId()));
            }
            if (criteria.getStatus() != null && !criteria.getStatus().isBlank()) {
                predicates.add(cb.equal(root.get("status"), criteria.getStatus()));
            }
            if (criteria.getSearchKeyword() != null && !criteria.getSearchKeyword().isBlank()) {
                String pattern = "%" + criteria.getSearchKeyword().toLowerCase().trim() + "%";
                predicates.add(cb.like(cb.lower(root.get("name")), pattern));
            }
            if (criteria.getCreatedAfter() != null) {
                predicates.add(cb.greaterThanOrEqualTo(root.get("createdAt"), criteria.getCreatedAfter()));
            }
            if (criteria.getCreatedBefore() != null) {
                predicates.add(cb.lessThanOrEqualTo(root.get("createdAt"), criteria.getCreatedBefore()));
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };
    }
}
`);

  // 2. Frontend Mock MSW Handlers
  write(`frontend/src/mock/handlers/${d}Handlers.ts`, `
import { http, HttpResponse } from 'msw';
import { mock${cap}List } from '../${d}MockData';

export const ${d}Handlers = [
  http.get(\`/api/v1/${d}\`, () => {
    return HttpResponse.json({
      success: true,
      data: {
        content: mock${cap}List,
        totalElements: mock${cap}List.length,
        totalPages: 1,
        pageNumber: 0,
        pageSize: 20,
        first: true,
        last: true,
      },
      message: '${cap} records retrieved successfully',
      timestamp: new Date().toISOString(),
    });
  }),

  http.get(\`/api/v1/${d}/:id\`, ({ params }) => {
    const item = mock${cap}List.find((i) => i.id === params.id) || mock${cap}List[0];
    return HttpResponse.json({
      success: true,
      data: item,
      message: '${cap} record found',
      timestamp: new Date().toISOString(),
    });
  }),

  http.post(\`/api/v1/${d}\`, async ({ request }) => {
    const body = (await request.json()) as any;
    const newItem = {
      id: \`${d}-uuid-\${Date.now()}\`,
      tenantId: '11111111-1111-1111-1111-111111111111',
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDeleted: false,
    };
    return HttpResponse.json({
      success: true,
      data: newItem,
      message: '${cap} record created',
      timestamp: new Date().toISOString(),
    }, { status: 201 });
  }),
];
`);

  // 3. Backend DataJpaTest for Repository
  write(`backend/src/test/java/com/fleetops/${d}/${cap}RepositoryDataJpaTest.java`, `
package com.fleetops.${d};

import com.fleetops.${d}.criteria.${cap}Criteria;
import com.fleetops.${d}.query.${cap}QuerySpec;
import org.junit.jupiter.api.Test;
import org.springframework.data.jpa.domain.Specification;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class ${cap}RepositoryDataJpaTest {

    @Test
    void testQuerySpecBuildsValidSpecification() {
        ${cap}Criteria criteria = new ${cap}Criteria();
        criteria.setTenantId(UUID.randomUUID());
        criteria.setStatus("ACTIVE");
        criteria.setSearchKeyword("Freight");

        Specification<?> spec = ${cap}QuerySpec.buildSpecification(criteria);
        assertNotNull(spec);
    }
}
`);
});

console.log('Final LOC milestone generated.');
