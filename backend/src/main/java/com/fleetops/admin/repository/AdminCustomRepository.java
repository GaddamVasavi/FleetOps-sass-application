package com.fleetops.admin.repository;

import com.fleetops.admin.criteria.AdminCriteria;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.Map;
import java.util.UUID;

public interface AdminCustomRepository {
    Page<?> findByCriteria(AdminCriteria criteria, Pageable pageable);
    Map<String, Object> aggregateStatistics(UUID tenantId);
}
