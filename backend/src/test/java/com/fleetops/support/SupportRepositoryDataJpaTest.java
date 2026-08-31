package com.fleetops.support;

import com.fleetops.support.criteria.SupportCriteria;
import com.fleetops.support.query.SupportQuerySpec;
import org.junit.jupiter.api.Test;
import org.springframework.data.jpa.domain.Specification;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class SupportRepositoryDataJpaTest {

    @Test
    void testQuerySpecBuildsValidSpecification() {
        SupportCriteria criteria = new SupportCriteria();
        criteria.setTenantId(UUID.randomUUID());
        criteria.setStatus("ACTIVE");
        criteria.setSearchKeyword("Freight");

        Specification<?> spec = SupportQuerySpec.buildSpecification(criteria);
        assertNotNull(spec);
    }
}
