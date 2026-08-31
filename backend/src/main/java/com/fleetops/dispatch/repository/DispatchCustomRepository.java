package com.fleetops.dispatch.repository;

import com.fleetops.dispatch.criteria.DispatchCriteria;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.Map;
import java.util.UUID;

public interface DispatchCustomRepository {
    Page<?> findByCriteria(DispatchCriteria criteria, Pageable pageable);
    Map<String, Object> aggregateStatistics(UUID tenantId);
}
