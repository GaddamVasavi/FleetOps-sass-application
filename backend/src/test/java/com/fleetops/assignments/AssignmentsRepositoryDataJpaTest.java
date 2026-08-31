package com.fleetops.assignments;

import com.fleetops.assignments.criteria.AssignmentsCriteria;
import com.fleetops.assignments.query.AssignmentsQuerySpec;
import org.junit.jupiter.api.Test;
import org.springframework.data.jpa.domain.Specification;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class AssignmentsRepositoryDataJpaTest {

    @Test
    void testQuerySpecBuildsValidSpecification() {
        AssignmentsCriteria criteria = new AssignmentsCriteria();
        criteria.setTenantId(UUID.randomUUID());
        criteria.setStatus("ACTIVE");
        criteria.setSearchKeyword("Freight");

        Specification<?> spec = AssignmentsQuerySpec.buildSpecification(criteria);
        assertNotNull(spec);
    }
}
