package com.fleetops.users.repository;

import com.fleetops.users.criteria.UsersCriteria;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.Map;
import java.util.UUID;

public interface UsersCustomRepository {
    Page<?> findByCriteria(UsersCriteria criteria, Pageable pageable);
    Map<String, Object> aggregateStatistics(UUID tenantId);
}
