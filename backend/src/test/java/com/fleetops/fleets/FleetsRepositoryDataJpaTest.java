package com.fleetops.fleets;

import com.fleetops.fleets.criteria.FleetsCriteria;
import com.fleetops.fleets.query.FleetsQuerySpec;
import org.junit.jupiter.api.Test;
import org.springframework.data.jpa.domain.Specification;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class FleetsRepositoryDataJpaTest {

    @Test
    void testQuerySpecBuildsValidSpecification() {
        FleetsCriteria criteria = new FleetsCriteria();
        criteria.setTenantId(UUID.randomUUID());
        criteria.setStatus("ACTIVE");
        criteria.setSearchKeyword("Freight");

        Specification<?> spec = FleetsQuerySpec.buildSpecification(criteria);
        assertNotNull(spec);
    }
}
