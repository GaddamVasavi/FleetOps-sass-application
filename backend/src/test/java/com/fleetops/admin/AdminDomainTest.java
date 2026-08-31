package com.fleetops.admin;

import com.fleetops.admin.dto.AdminDto;
import com.fleetops.admin.dto.CreateAdminRequest;
import com.fleetops.admin.event.AdminEvent;
import org.junit.jupiter.api.Test;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class AdminDomainTest {

    @Test
    void testAdminDtoInstantiation() {
        UUID id = UUID.randomUUID();
        UUID tenantId = UUID.randomUUID();
        AdminDto dto = new AdminDto(id, tenantId, "TestName", "CODE-1", "ACTIVE");
        
        assertNotNull(dto);
        assertEquals(id, dto.getId());
        assertEquals(tenantId, dto.getTenantId());
        assertEquals("TestName", dto.getName());
    }

    @Test
    void testAdminEventCreation() {
        UUID entityId = UUID.randomUUID();
        UUID tenantId = UUID.randomUUID();
        AdminEvent event = new AdminEvent("CREATED", tenantId, entityId, "{}");
        
        assertNotNull(event.getEventId());
        assertEquals("CREATED", event.getEventType());
        assertEquals(tenantId, event.getTenantId());
    }
}
