package com.fleetops.vehicles;

import com.fleetops.vehicles.criteria.VehiclesCriteria;
import com.fleetops.vehicles.query.VehiclesQuerySpec;
import org.junit.jupiter.api.Test;
import org.springframework.data.jpa.domain.Specification;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class VehiclesRepositoryDataJpaTest {

    @Test
    void testQuerySpecBuildsValidSpecification() {
        VehiclesCriteria criteria = new VehiclesCriteria();
        criteria.setTenantId(UUID.randomUUID());
        criteria.setStatus("ACTIVE");
        criteria.setSearchKeyword("Freight");

        Specification<?> spec = VehiclesQuerySpec.buildSpecification(criteria);
        assertNotNull(spec);
    }
}
