package com.fleetops.drivers;

import com.fleetops.drivers.criteria.DriversCriteria;
import com.fleetops.drivers.query.DriversQuerySpec;
import org.junit.jupiter.api.Test;
import org.springframework.data.jpa.domain.Specification;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class DriversRepositoryDataJpaTest {

    @Test
    void testQuerySpecBuildsValidSpecification() {
        DriversCriteria criteria = new DriversCriteria();
        criteria.setTenantId(UUID.randomUUID());
        criteria.setStatus("ACTIVE");
        criteria.setSearchKeyword("Freight");

        Specification<?> spec = DriversQuerySpec.buildSpecification(criteria);
        assertNotNull(spec);
    }
}
