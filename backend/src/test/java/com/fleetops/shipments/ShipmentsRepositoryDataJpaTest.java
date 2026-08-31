package com.fleetops.shipments;

import com.fleetops.shipments.criteria.ShipmentsCriteria;
import com.fleetops.shipments.query.ShipmentsQuerySpec;
import org.junit.jupiter.api.Test;
import org.springframework.data.jpa.domain.Specification;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class ShipmentsRepositoryDataJpaTest {

    @Test
    void testQuerySpecBuildsValidSpecification() {
        ShipmentsCriteria criteria = new ShipmentsCriteria();
        criteria.setTenantId(UUID.randomUUID());
        criteria.setStatus("ACTIVE");
        criteria.setSearchKeyword("Freight");

        Specification<?> spec = ShipmentsQuerySpec.buildSpecification(criteria);
        assertNotNull(spec);
    }
}
