package com.fleetops.reporting.repository;

import com.fleetops.reporting.criteria.ReportingCriteria;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.Map;
import java.util.UUID;

public interface ReportingCustomRepository {
    Page<?> findByCriteria(ReportingCriteria criteria, Pageable pageable);
    Map<String, Object> aggregateStatistics(UUID tenantId);
}
