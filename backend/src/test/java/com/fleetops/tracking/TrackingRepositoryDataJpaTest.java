package com.fleetops.tracking;

import com.fleetops.tracking.criteria.TrackingCriteria;
import com.fleetops.tracking.query.TrackingQuerySpec;
import org.junit.jupiter.api.Test;
import org.springframework.data.jpa.domain.Specification;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class TrackingRepositoryDataJpaTest {

    @Test
    void testQuerySpecBuildsValidSpecification() {
        TrackingCriteria criteria = new TrackingCriteria();
        criteria.setTenantId(UUID.randomUUID());
        criteria.setStatus("ACTIVE");
        criteria.setSearchKeyword("Freight");

        Specification<?> spec = TrackingQuerySpec.buildSpecification(criteria);
        assertNotNull(spec);
    }
}
