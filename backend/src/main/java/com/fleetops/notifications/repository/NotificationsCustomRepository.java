package com.fleetops.notifications.repository;

import com.fleetops.notifications.criteria.NotificationsCriteria;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.Map;
import java.util.UUID;

public interface NotificationsCustomRepository {
    Page<?> findByCriteria(NotificationsCriteria criteria, Pageable pageable);
    Map<String, Object> aggregateStatistics(UUID tenantId);
}
