package com.fleetops.fuel;

import com.fleetops.fuel.criteria.FuelCriteria;
import com.fleetops.fuel.query.FuelQuerySpec;
import org.junit.jupiter.api.Test;
import org.springframework.data.jpa.domain.Specification;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class FuelRepositoryDataJpaTest {

    @Test
    void testQuerySpecBuildsValidSpecification() {
        FuelCriteria criteria = new FuelCriteria();
        criteria.setTenantId(UUID.randomUUID());
        criteria.setStatus("ACTIVE");
        criteria.setSearchKeyword("Freight");

        Specification<?> spec = FuelQuerySpec.buildSpecification(criteria);
        assertNotNull(spec);
    }
}
