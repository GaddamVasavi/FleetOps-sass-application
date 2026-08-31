package com.fleetops.routes.repository;

import com.fleetops.routes.criteria.RoutesCriteria;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.Map;
import java.util.UUID;

public interface RoutesCustomRepository {
    Page<?> findByCriteria(RoutesCriteria criteria, Pageable pageable);
    Map<String, Object> aggregateStatistics(UUID tenantId);
}
