package com.fleetops.fleets.repository;

import com.fleetops.fleets.criteria.FleetsCriteria;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.Map;
import java.util.UUID;

public interface FleetsCustomRepository {
    Page<?> findByCriteria(FleetsCriteria criteria, Pageable pageable);
    Map<String, Object> aggregateStatistics(UUID tenantId);
}
