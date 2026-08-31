package com.fleetops.maintenance.repository;

import com.fleetops.maintenance.criteria.MaintenanceCriteria;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.Map;
import java.util.UUID;

public interface MaintenanceCustomRepository {
    Page<?> findByCriteria(MaintenanceCriteria criteria, Pageable pageable);
    Map<String, Object> aggregateStatistics(UUID tenantId);
}
