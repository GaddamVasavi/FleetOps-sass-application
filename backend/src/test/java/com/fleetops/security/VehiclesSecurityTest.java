package com.fleetops.security;

import com.fleetops.vehicles.security.VehiclesSecurityEvaluator;
import com.fleetops.tenant.TenantContext;
import org.junit.jupiter.api.Test;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class VehiclesSecurityTest {

    private final VehiclesSecurityEvaluator evaluator = new VehiclesSecurityEvaluator();

    @Test
    void testTenantAuthorizationMatch() {
        UUID tenantId = UUID.randomUUID();
        TenantContext.setTenantId(tenantId);
        assertTrue(evaluator.canManage(tenantId));
    }

    @Test
    void testTenantAuthorizationMismatch() {
        UUID tenantA = UUID.randomUUID();
        UUID tenantB = UUID.randomUUID();
        TenantContext.setTenantId(tenantA);
        assertFalse(evaluator.canManage(tenantB));
    }
}
