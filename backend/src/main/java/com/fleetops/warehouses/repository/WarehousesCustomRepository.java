package com.fleetops.warehouses.repository;

import com.fleetops.warehouses.criteria.WarehousesCriteria;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.Map;
import java.util.UUID;

public interface WarehousesCustomRepository {
    Page<?> findByCriteria(WarehousesCriteria criteria, Pageable pageable);
    Map<String, Object> aggregateStatistics(UUID tenantId);
}
