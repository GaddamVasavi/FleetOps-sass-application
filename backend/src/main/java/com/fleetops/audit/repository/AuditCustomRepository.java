package com.fleetops.audit.repository;

import com.fleetops.audit.criteria.AuditCriteria;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.Map;
import java.util.UUID;

public interface AuditCustomRepository {
    Page<?> findByCriteria(AuditCriteria criteria, Pageable pageable);
    Map<String, Object> aggregateStatistics(UUID tenantId);
}
