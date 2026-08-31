package com.fleetops.security;

import com.fleetops.audit.security.AuditSecurityEvaluator;
import com.fleetops.tenant.TenantContext;
import org.junit.jupiter.api.Test;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class AuditSecurityTest {

    private final AuditSecurityEvaluator evaluator = new AuditSecurityEvaluator();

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
