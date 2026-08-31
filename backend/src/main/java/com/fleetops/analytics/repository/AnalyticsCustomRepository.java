package com.fleetops.analytics.repository;

import com.fleetops.analytics.criteria.AnalyticsCriteria;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.Map;
import java.util.UUID;

public interface AnalyticsCustomRepository {
    Page<?> findByCriteria(AnalyticsCriteria criteria, Pageable pageable);
    Map<String, Object> aggregateStatistics(UUID tenantId);
}
