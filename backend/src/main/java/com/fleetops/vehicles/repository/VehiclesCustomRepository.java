package com.fleetops.vehicles.repository;

import com.fleetops.vehicles.criteria.VehiclesCriteria;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.Map;
import java.util.UUID;

public interface VehiclesCustomRepository {
    Page<?> findByCriteria(VehiclesCriteria criteria, Pageable pageable);
    Map<String, Object> aggregateStatistics(UUID tenantId);
}
