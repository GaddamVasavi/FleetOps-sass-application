package com.fleetops.auth.repository;

import com.fleetops.auth.criteria.AuthCriteria;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.Map;
import java.util.UUID;

public interface AuthCustomRepository {
    Page<?> findByCriteria(AuthCriteria criteria, Pageable pageable);
    Map<String, Object> aggregateStatistics(UUID tenantId);
}
