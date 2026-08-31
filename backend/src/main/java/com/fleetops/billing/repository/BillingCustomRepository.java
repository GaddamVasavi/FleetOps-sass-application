package com.fleetops.billing.repository;

import com.fleetops.billing.criteria.BillingCriteria;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.Map;
import java.util.UUID;

public interface BillingCustomRepository {
    Page<?> findByCriteria(BillingCriteria criteria, Pageable pageable);
    Map<String, Object> aggregateStatistics(UUID tenantId);
}
