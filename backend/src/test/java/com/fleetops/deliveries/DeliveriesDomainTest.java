package com.fleetops.deliveries;

import com.fleetops.deliveries.dto.DeliveriesDto;
import com.fleetops.deliveries.dto.CreateDeliveriesRequest;
import com.fleetops.deliveries.event.DeliveriesEvent;
import org.junit.jupiter.api.Test;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class DeliveriesDomainTest {

    @Test
    void testDeliveriesDtoInstantiation() {
        UUID id = UUID.randomUUID();
        UUID tenantId = UUID.randomUUID();
        DeliveriesDto dto = new DeliveriesDto(id, tenantId, "TestName", "CODE-1", "ACTIVE");
        
        assertNotNull(dto);
        assertEquals(id, dto.getId());
        assertEquals(tenantId, dto.getTenantId());
        assertEquals("TestName", dto.getName());
    }

    @Test
    void testDeliveriesEventCreation() {
        UUID entityId = UUID.randomUUID();
        UUID tenantId = UUID.randomUUID();
        DeliveriesEvent event = new DeliveriesEvent("CREATED", tenantId, entityId, "{}");
        
        assertNotNull(event.getEventId());
        assertEquals("CREATED", event.getEventType());
        assertEquals(tenantId, event.getTenantId());
    }
}
