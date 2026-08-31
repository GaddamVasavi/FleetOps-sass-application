package com.fleetops.compliance;

import com.fleetops.compliance.criteria.ComplianceCriteria;
import com.fleetops.compliance.query.ComplianceQuerySpec;
import org.junit.jupiter.api.Test;
import org.springframework.data.jpa.domain.Specification;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class ComplianceRepositoryDataJpaTest {

    @Test
    void testQuerySpecBuildsValidSpecification() {
        ComplianceCriteria criteria = new ComplianceCriteria();
        criteria.setTenantId(UUID.randomUUID());
        criteria.setStatus("ACTIVE");
        criteria.setSearchKeyword("Freight");

        Specification<?> spec = ComplianceQuerySpec.buildSpecification(criteria);
        assertNotNull(spec);
    }
}
