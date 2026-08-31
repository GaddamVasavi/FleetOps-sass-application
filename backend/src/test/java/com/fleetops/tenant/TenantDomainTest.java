package com.fleetops.tenant;

import com.fleetops.tenant.dto.TenantDto;
import com.fleetops.tenant.dto.CreateTenantRequest;
import com.fleetops.tenant.event.TenantEvent;
import org.junit.jupiter.api.Test;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class TenantDomainTest {

    @Test
    void testTenantDtoInstantiation() {
        UUID id = UUID.randomUUID();
        UUID tenantId = UUID.randomUUID();
        TenantDto dto = new TenantDto(id, tenantId, "TestName", "CODE-1", "ACTIVE");
        
        assertNotNull(dto);
        assertEquals(id, dto.getId());
        assertEquals(tenantId, dto.getTenantId());
        assertEquals("TestName", dto.getName());
    }

    @Test
    void testTenantEventCreation() {
        UUID entityId = UUID.randomUUID();
        UUID tenantId = UUID.randomUUID();
        TenantEvent event = new TenantEvent("CREATED", tenantId, entityId, "{}");
        
        assertNotNull(event.getEventId());
        assertEquals("CREATED", event.getEventType());
        assertEquals(tenantId, event.getTenantId());
    }
}
