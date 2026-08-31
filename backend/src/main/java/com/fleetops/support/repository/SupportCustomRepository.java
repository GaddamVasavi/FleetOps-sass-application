package com.fleetops.support.repository;

import com.fleetops.support.criteria.SupportCriteria;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.Map;
import java.util.UUID;

public interface SupportCustomRepository {
    Page<?> findByCriteria(SupportCriteria criteria, Pageable pageable);
    Map<String, Object> aggregateStatistics(UUID tenantId);
}
