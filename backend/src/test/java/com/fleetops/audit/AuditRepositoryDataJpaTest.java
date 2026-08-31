package com.fleetops.audit;

import com.fleetops.audit.criteria.AuditCriteria;
import com.fleetops.audit.query.AuditQuerySpec;
import org.junit.jupiter.api.Test;
import org.springframework.data.jpa.domain.Specification;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class AuditRepositoryDataJpaTest {

    @Test
    void testQuerySpecBuildsValidSpecification() {
        AuditCriteria criteria = new AuditCriteria();
        criteria.setTenantId(UUID.randomUUID());
        criteria.setStatus("ACTIVE");
        criteria.setSearchKeyword("Freight");

        Specification<?> spec = AuditQuerySpec.buildSpecification(criteria);
        assertNotNull(spec);
    }
}
