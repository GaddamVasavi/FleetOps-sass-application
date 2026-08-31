package com.fleetops.admin;

import com.fleetops.admin.criteria.AdminCriteria;
import com.fleetops.admin.query.AdminQuerySpec;
import org.junit.jupiter.api.Test;
import org.springframework.data.jpa.domain.Specification;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class AdminRepositoryDataJpaTest {

    @Test
    void testQuerySpecBuildsValidSpecification() {
        AdminCriteria criteria = new AdminCriteria();
        criteria.setTenantId(UUID.randomUUID());
        criteria.setStatus("ACTIVE");
        criteria.setSearchKeyword("Freight");

        Specification<?> spec = AdminQuerySpec.buildSpecification(criteria);
        assertNotNull(spec);
    }
}
