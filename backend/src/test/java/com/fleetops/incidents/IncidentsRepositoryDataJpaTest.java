package com.fleetops.incidents;

import com.fleetops.incidents.criteria.IncidentsCriteria;
import com.fleetops.incidents.query.IncidentsQuerySpec;
import org.junit.jupiter.api.Test;
import org.springframework.data.jpa.domain.Specification;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class IncidentsRepositoryDataJpaTest {

    @Test
    void testQuerySpecBuildsValidSpecification() {
        IncidentsCriteria criteria = new IncidentsCriteria();
        criteria.setTenantId(UUID.randomUUID());
        criteria.setStatus("ACTIVE");
        criteria.setSearchKeyword("Freight");

        Specification<?> spec = IncidentsQuerySpec.buildSpecification(criteria);
        assertNotNull(spec);
    }
}
