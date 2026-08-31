package com.fleetops.dispatch;

import com.fleetops.dispatch.criteria.DispatchCriteria;
import com.fleetops.dispatch.query.DispatchQuerySpec;
import org.junit.jupiter.api.Test;
import org.springframework.data.jpa.domain.Specification;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class DispatchRepositoryDataJpaTest {

    @Test
    void testQuerySpecBuildsValidSpecification() {
        DispatchCriteria criteria = new DispatchCriteria();
        criteria.setTenantId(UUID.randomUUID());
        criteria.setStatus("ACTIVE");
        criteria.setSearchKeyword("Freight");

        Specification<?> spec = DispatchQuerySpec.buildSpecification(criteria);
        assertNotNull(spec);
    }
}
