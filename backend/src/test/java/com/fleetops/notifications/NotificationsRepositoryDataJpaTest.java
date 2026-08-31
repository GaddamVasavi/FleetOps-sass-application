package com.fleetops.notifications;

import com.fleetops.notifications.criteria.NotificationsCriteria;
import com.fleetops.notifications.query.NotificationsQuerySpec;
import org.junit.jupiter.api.Test;
import org.springframework.data.jpa.domain.Specification;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class NotificationsRepositoryDataJpaTest {

    @Test
    void testQuerySpecBuildsValidSpecification() {
        NotificationsCriteria criteria = new NotificationsCriteria();
        criteria.setTenantId(UUID.randomUUID());
        criteria.setStatus("ACTIVE");
        criteria.setSearchKeyword("Freight");

        Specification<?> spec = NotificationsQuerySpec.buildSpecification(criteria);
        assertNotNull(spec);
    }
}
