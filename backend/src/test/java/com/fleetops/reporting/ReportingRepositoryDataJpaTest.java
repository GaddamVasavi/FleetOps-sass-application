package com.fleetops.reporting;

import com.fleetops.reporting.criteria.ReportingCriteria;
import com.fleetops.reporting.query.ReportingQuerySpec;
import org.junit.jupiter.api.Test;
import org.springframework.data.jpa.domain.Specification;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class ReportingRepositoryDataJpaTest {

    @Test
    void testQuerySpecBuildsValidSpecification() {
        ReportingCriteria criteria = new ReportingCriteria();
        criteria.setTenantId(UUID.randomUUID());
        criteria.setStatus("ACTIVE");
        criteria.setSearchKeyword("Freight");

        Specification<?> spec = ReportingQuerySpec.buildSpecification(criteria);
        assertNotNull(spec);
    }
}
