package com.fleetops.analytics;

import com.fleetops.analytics.criteria.AnalyticsCriteria;
import com.fleetops.analytics.query.AnalyticsQuerySpec;
import org.junit.jupiter.api.Test;
import org.springframework.data.jpa.domain.Specification;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class AnalyticsRepositoryDataJpaTest {

    @Test
    void testQuerySpecBuildsValidSpecification() {
        AnalyticsCriteria criteria = new AnalyticsCriteria();
        criteria.setTenantId(UUID.randomUUID());
        criteria.setStatus("ACTIVE");
        criteria.setSearchKeyword("Freight");

        Specification<?> spec = AnalyticsQuerySpec.buildSpecification(criteria);
        assertNotNull(spec);
    }
}
