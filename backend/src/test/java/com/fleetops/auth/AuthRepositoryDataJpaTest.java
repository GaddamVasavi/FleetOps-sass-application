package com.fleetops.auth;

import com.fleetops.auth.criteria.AuthCriteria;
import com.fleetops.auth.query.AuthQuerySpec;
import org.junit.jupiter.api.Test;
import org.springframework.data.jpa.domain.Specification;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class AuthRepositoryDataJpaTest {

    @Test
    void testQuerySpecBuildsValidSpecification() {
        AuthCriteria criteria = new AuthCriteria();
        criteria.setTenantId(UUID.randomUUID());
        criteria.setStatus("ACTIVE");
        criteria.setSearchKeyword("Freight");

        Specification<?> spec = AuthQuerySpec.buildSpecification(criteria);
        assertNotNull(spec);
    }
}
