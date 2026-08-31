package com.fleetops.tracking.repository;

import com.fleetops.tracking.criteria.TrackingCriteria;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.Map;
import java.util.UUID;

public interface TrackingCustomRepository {
    Page<?> findByCriteria(TrackingCriteria criteria, Pageable pageable);
    Map<String, Object> aggregateStatistics(UUID tenantId);
}
