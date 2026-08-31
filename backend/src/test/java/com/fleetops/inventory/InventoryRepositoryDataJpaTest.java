package com.fleetops.inventory;

import com.fleetops.inventory.criteria.InventoryCriteria;
import com.fleetops.inventory.query.InventoryQuerySpec;
import org.junit.jupiter.api.Test;
import org.springframework.data.jpa.domain.Specification;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class InventoryRepositoryDataJpaTest {

    @Test
    void testQuerySpecBuildsValidSpecification() {
        InventoryCriteria criteria = new InventoryCriteria();
        criteria.setTenantId(UUID.randomUUID());
        criteria.setStatus("ACTIVE");
        criteria.setSearchKeyword("Freight");

        Specification<?> spec = InventoryQuerySpec.buildSpecification(criteria);
        assertNotNull(spec);
    }
}
