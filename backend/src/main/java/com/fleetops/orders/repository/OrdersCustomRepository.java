package com.fleetops.orders.repository;

import com.fleetops.orders.criteria.OrdersCriteria;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.Map;
import java.util.UUID;

public interface OrdersCustomRepository {
    Page<?> findByCriteria(OrdersCriteria criteria, Pageable pageable);
    Map<String, Object> aggregateStatistics(UUID tenantId);
}
