package com.fleetops.users;

import com.fleetops.users.criteria.UsersCriteria;
import com.fleetops.users.query.UsersQuerySpec;
import org.junit.jupiter.api.Test;
import org.springframework.data.jpa.domain.Specification;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class UsersRepositoryDataJpaTest {

    @Test
    void testQuerySpecBuildsValidSpecification() {
        UsersCriteria criteria = new UsersCriteria();
        criteria.setTenantId(UUID.randomUUID());
        criteria.setStatus("ACTIVE");
        criteria.setSearchKeyword("Freight");

        Specification<?> spec = UsersQuerySpec.buildSpecification(criteria);
        assertNotNull(spec);
    }
}
