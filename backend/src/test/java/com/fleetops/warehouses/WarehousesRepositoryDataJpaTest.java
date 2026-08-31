package com.fleetops.warehouses;

import com.fleetops.warehouses.criteria.WarehousesCriteria;
import com.fleetops.warehouses.query.WarehousesQuerySpec;
import org.junit.jupiter.api.Test;
import org.springframework.data.jpa.domain.Specification;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class WarehousesRepositoryDataJpaTest {

    @Test
    void testQuerySpecBuildsValidSpecification() {
        WarehousesCriteria criteria = new WarehousesCriteria();
        criteria.setTenantId(UUID.randomUUID());
        criteria.setStatus("ACTIVE");
        criteria.setSearchKeyword("Freight");

        Specification<?> spec = WarehousesQuerySpec.buildSpecification(criteria);
        assertNotNull(spec);
    }
}
