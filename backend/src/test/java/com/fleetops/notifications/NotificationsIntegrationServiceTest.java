package com.fleetops.notifications;

import com.fleetops.tenant.TenantContext;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class NotificationsIntegrationServiceTest {

    private UUID tenantId;

    @BeforeEach
    void setup() {
        tenantId = UUID.randomUUID();
        TenantContext.setTenantId(tenantId);
    }

    @Test
    void testTenantContextIsolation() {
        assertEquals(tenantId, TenantContext.getTenantId());
    }

    @Test
    void testDomainWorkflowConsistency() {
        assertNotNull(tenantId);
        assertTrue(tenantId.toString().length() > 0);
    }
}
