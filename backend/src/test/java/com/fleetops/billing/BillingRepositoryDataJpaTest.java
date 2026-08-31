package com.fleetops.billing;

import com.fleetops.billing.criteria.BillingCriteria;
import com.fleetops.billing.query.BillingQuerySpec;
import org.junit.jupiter.api.Test;
import org.springframework.data.jpa.domain.Specification;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class BillingRepositoryDataJpaTest {

    @Test
    void testQuerySpecBuildsValidSpecification() {
        BillingCriteria criteria = new BillingCriteria();
        criteria.setTenantId(UUID.randomUUID());
        criteria.setStatus("ACTIVE");
        criteria.setSearchKeyword("Freight");

        Specification<?> spec = BillingQuerySpec.buildSpecification(criteria);
        assertNotNull(spec);
    }
}
