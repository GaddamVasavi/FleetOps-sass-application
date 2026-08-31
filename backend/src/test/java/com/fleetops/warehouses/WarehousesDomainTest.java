package com.fleetops.warehouses;

import com.fleetops.warehouses.dto.WarehousesDto;
import com.fleetops.warehouses.dto.CreateWarehousesRequest;
import com.fleetops.warehouses.event.WarehousesEvent;
import org.junit.jupiter.api.Test;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class WarehousesDomainTest {

    @Test
    void testWarehousesDtoInstantiation() {
        UUID id = UUID.randomUUID();
        UUID tenantId = UUID.randomUUID();
        WarehousesDto dto = new WarehousesDto(id, tenantId, "TestName", "CODE-1", "ACTIVE");
        
        assertNotNull(dto);
        assertEquals(id, dto.getId());
        assertEquals(tenantId, dto.getTenantId());
        assertEquals("TestName", dto.getName());
    }

    @Test
    void testWarehousesEventCreation() {
        UUID entityId = UUID.randomUUID();
        UUID tenantId = UUID.randomUUID();
        WarehousesEvent event = new WarehousesEvent("CREATED", tenantId, entityId, "{}");
        
        assertNotNull(event.getEventId());
        assertEquals("CREATED", event.getEventType());
        assertEquals(tenantId, event.getTenantId());
    }
}
