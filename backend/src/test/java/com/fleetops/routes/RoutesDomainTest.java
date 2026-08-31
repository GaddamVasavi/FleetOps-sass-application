package com.fleetops.routes;

import com.fleetops.routes.dto.RoutesDto;
import com.fleetops.routes.dto.CreateRoutesRequest;
import com.fleetops.routes.event.RoutesEvent;
import org.junit.jupiter.api.Test;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class RoutesDomainTest {

    @Test
    void testRoutesDtoInstantiation() {
        UUID id = UUID.randomUUID();
        UUID tenantId = UUID.randomUUID();
        RoutesDto dto = new RoutesDto(id, tenantId, "TestName", "CODE-1", "ACTIVE");
        
        assertNotNull(dto);
        assertEquals(id, dto.getId());
        assertEquals(tenantId, dto.getTenantId());
        assertEquals("TestName", dto.getName());
    }

    @Test
    void testRoutesEventCreation() {
        UUID entityId = UUID.randomUUID();
        UUID tenantId = UUID.randomUUID();
        RoutesEvent event = new RoutesEvent("CREATED", tenantId, entityId, "{}");
        
        assertNotNull(event.getEventId());
        assertEquals("CREATED", event.getEventType());
        assertEquals(tenantId, event.getTenantId());
    }
}
