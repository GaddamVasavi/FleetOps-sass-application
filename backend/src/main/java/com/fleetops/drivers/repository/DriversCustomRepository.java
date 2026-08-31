package com.fleetops.drivers.repository;

import com.fleetops.drivers.criteria.DriversCriteria;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.Map;
import java.util.UUID;

public interface DriversCustomRepository {
    Page<?> findByCriteria(DriversCriteria criteria, Pageable pageable);
    Map<String, Object> aggregateStatistics(UUID tenantId);
}
