package com.fleetops.compliance.repository;

import com.fleetops.compliance.criteria.ComplianceCriteria;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.Map;
import java.util.UUID;

public interface ComplianceCustomRepository {
    Page<?> findByCriteria(ComplianceCriteria criteria, Pageable pageable);
    Map<String, Object> aggregateStatistics(UUID tenantId);
}
