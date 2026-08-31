package com.fleetops.shipments.repository;

import com.fleetops.shipments.criteria.ShipmentsCriteria;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.Map;
import java.util.UUID;

public interface ShipmentsCustomRepository {
    Page<?> findByCriteria(ShipmentsCriteria criteria, Pageable pageable);
    Map<String, Object> aggregateStatistics(UUID tenantId);
}
