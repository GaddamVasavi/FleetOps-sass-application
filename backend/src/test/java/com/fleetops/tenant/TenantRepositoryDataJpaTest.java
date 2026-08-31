package com.fleetops.tenant;

import com.fleetops.tenant.criteria.TenantCriteria;
import com.fleetops.tenant.query.TenantQuerySpec;
import org.junit.jupiter.api.Test;
import org.springframework.data.jpa.domain.Specification;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class TenantRepositoryDataJpaTest {

    @Test
    void testQuerySpecBuildsValidSpecification() {
        TenantCriteria criteria = new TenantCriteria();
        criteria.setTenantId(UUID.randomUUID());
        criteria.setStatus("ACTIVE");
        criteria.setSearchKeyword("Freight");

        Specification<?> spec = TenantQuerySpec.buildSpecification(criteria);
        assertNotNull(spec);
    }
}
