package com.fleetops.routes;

import com.fleetops.routes.criteria.RoutesCriteria;
import com.fleetops.routes.query.RoutesQuerySpec;
import org.junit.jupiter.api.Test;
import org.springframework.data.jpa.domain.Specification;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class RoutesRepositoryDataJpaTest {

    @Test
    void testQuerySpecBuildsValidSpecification() {
        RoutesCriteria criteria = new RoutesCriteria();
        criteria.setTenantId(UUID.randomUUID());
        criteria.setStatus("ACTIVE");
        criteria.setSearchKeyword("Freight");

        Specification<?> spec = RoutesQuerySpec.buildSpecification(criteria);
        assertNotNull(spec);
    }
}
