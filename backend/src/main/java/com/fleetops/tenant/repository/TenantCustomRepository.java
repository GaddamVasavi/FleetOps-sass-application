package com.fleetops.tenant.repository;

import com.fleetops.tenant.criteria.TenantCriteria;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.Map;
import java.util.UUID;

public interface TenantCustomRepository {
    Page<?> findByCriteria(TenantCriteria criteria, Pageable pageable);
    Map<String, Object> aggregateStatistics(UUID tenantId);
}
