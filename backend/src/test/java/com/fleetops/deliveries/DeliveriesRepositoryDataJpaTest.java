package com.fleetops.deliveries;

import com.fleetops.deliveries.criteria.DeliveriesCriteria;
import com.fleetops.deliveries.query.DeliveriesQuerySpec;
import org.junit.jupiter.api.Test;
import org.springframework.data.jpa.domain.Specification;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class DeliveriesRepositoryDataJpaTest {

    @Test
    void testQuerySpecBuildsValidSpecification() {
        DeliveriesCriteria criteria = new DeliveriesCriteria();
        criteria.setTenantId(UUID.randomUUID());
        criteria.setStatus("ACTIVE");
        criteria.setSearchKeyword("Freight");

        Specification<?> spec = DeliveriesQuerySpec.buildSpecification(criteria);
        assertNotNull(spec);
    }
}
