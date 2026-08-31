package com.fleetops.deliveries.repository;

import com.fleetops.deliveries.criteria.DeliveriesCriteria;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.Map;
import java.util.UUID;

public interface DeliveriesCustomRepository {
    Page<?> findByCriteria(DeliveriesCriteria criteria, Pageable pageable);
    Map<String, Object> aggregateStatistics(UUID tenantId);
}
