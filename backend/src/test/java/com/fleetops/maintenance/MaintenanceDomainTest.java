package com.fleetops.maintenance;

import com.fleetops.maintenance.dto.MaintenanceDto;
import com.fleetops.maintenance.dto.CreateMaintenanceRequest;
import com.fleetops.maintenance.event.MaintenanceEvent;
import org.junit.jupiter.api.Test;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class MaintenanceDomainTest {

    @Test
    void testMaintenanceDtoInstantiation() {
        UUID id = UUID.randomUUID();
        UUID tenantId = UUID.randomUUID();
        MaintenanceDto dto = new MaintenanceDto(id, tenantId, "TestName", "CODE-1", "ACTIVE");
        
        assertNotNull(dto);
        assertEquals(id, dto.getId());
        assertEquals(tenantId, dto.getTenantId());
        assertEquals("TestName", dto.getName());
    }

    @Test
    void testMaintenanceEventCreation() {
        UUID entityId = UUID.randomUUID();
        UUID tenantId = UUID.randomUUID();
        MaintenanceEvent event = new MaintenanceEvent("CREATED", tenantId, entityId, "{}");
        
        assertNotNull(event.getEventId());
        assertEquals("CREATED", event.getEventType());
        assertEquals(tenantId, event.getTenantId());
    }
}
