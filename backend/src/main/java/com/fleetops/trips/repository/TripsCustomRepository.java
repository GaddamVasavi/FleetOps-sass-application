package com.fleetops.trips.repository;

import com.fleetops.trips.criteria.TripsCriteria;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.Map;
import java.util.UUID;

public interface TripsCustomRepository {
    Page<?> findByCriteria(TripsCriteria criteria, Pageable pageable);
    Map<String, Object> aggregateStatistics(UUID tenantId);
}
