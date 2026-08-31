package com.fleetops.orders;

import com.fleetops.orders.criteria.OrdersCriteria;
import com.fleetops.orders.query.OrdersQuerySpec;
import org.junit.jupiter.api.Test;
import org.springframework.data.jpa.domain.Specification;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class OrdersRepositoryDataJpaTest {

    @Test
    void testQuerySpecBuildsValidSpecification() {
        OrdersCriteria criteria = new OrdersCriteria();
        criteria.setTenantId(UUID.randomUUID());
        criteria.setStatus("ACTIVE");
        criteria.setSearchKeyword("Freight");

        Specification<?> spec = OrdersQuerySpec.buildSpecification(criteria);
        assertNotNull(spec);
    }
}
