package com.fleetops.inventory.repository;

import com.fleetops.inventory.criteria.InventoryCriteria;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.Map;
import java.util.UUID;

public interface InventoryCustomRepository {
    Page<?> findByCriteria(InventoryCriteria criteria, Pageable pageable);
    Map<String, Object> aggregateStatistics(UUID tenantId);
}
