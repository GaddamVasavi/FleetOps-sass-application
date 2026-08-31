package com.fleetops.trips;

import com.fleetops.trips.criteria.TripsCriteria;
import com.fleetops.trips.query.TripsQuerySpec;
import org.junit.jupiter.api.Test;
import org.springframework.data.jpa.domain.Specification;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class TripsRepositoryDataJpaTest {

    @Test
    void testQuerySpecBuildsValidSpecification() {
        TripsCriteria criteria = new TripsCriteria();
        criteria.setTenantId(UUID.randomUUID());
        criteria.setStatus("ACTIVE");
        criteria.setSearchKeyword("Freight");

        Specification<?> spec = TripsQuerySpec.buildSpecification(criteria);
        assertNotNull(spec);
    }
}
