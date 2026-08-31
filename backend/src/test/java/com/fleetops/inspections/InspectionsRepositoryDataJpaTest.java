package com.fleetops.inspections;

import com.fleetops.inspections.criteria.InspectionsCriteria;
import com.fleetops.inspections.query.InspectionsQuerySpec;
import org.junit.jupiter.api.Test;
import org.springframework.data.jpa.domain.Specification;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class InspectionsRepositoryDataJpaTest {

    @Test
    void testQuerySpecBuildsValidSpecification() {
        InspectionsCriteria criteria = new InspectionsCriteria();
        criteria.setTenantId(UUID.randomUUID());
        criteria.setStatus("ACTIVE");
        criteria.setSearchKeyword("Freight");

        Specification<?> spec = InspectionsQuerySpec.buildSpecification(criteria);
        assertNotNull(spec);
    }
}
