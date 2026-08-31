package com.fleetops.maintenance;

import com.fleetops.maintenance.criteria.MaintenanceCriteria;
import com.fleetops.maintenance.query.MaintenanceQuerySpec;
import org.junit.jupiter.api.Test;
import org.springframework.data.jpa.domain.Specification;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class MaintenanceRepositoryDataJpaTest {

    @Test
    void testQuerySpecBuildsValidSpecification() {
        MaintenanceCriteria criteria = new MaintenanceCriteria();
        criteria.setTenantId(UUID.randomUUID());
        criteria.setStatus("ACTIVE");
        criteria.setSearchKeyword("Freight");

        Specification<?> spec = MaintenanceQuerySpec.buildSpecification(criteria);
        assertNotNull(spec);
    }
}
