package com.fleetops.users;

import com.fleetops.users.dto.UsersDto;
import com.fleetops.users.dto.CreateUsersRequest;
import com.fleetops.users.event.UsersEvent;
import org.junit.jupiter.api.Test;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class UsersDomainTest {

    @Test
    void testUsersDtoInstantiation() {
        UUID id = UUID.randomUUID();
        UUID tenantId = UUID.randomUUID();
        UsersDto dto = new UsersDto(id, tenantId, "TestName", "CODE-1", "ACTIVE");
        
        assertNotNull(dto);
        assertEquals(id, dto.getId());
        assertEquals(tenantId, dto.getTenantId());
        assertEquals("TestName", dto.getName());
    }

    @Test
    void testUsersEventCreation() {
        UUID entityId = UUID.randomUUID();
        UUID tenantId = UUID.randomUUID();
        UsersEvent event = new UsersEvent("CREATED", tenantId, entityId, "{}");
        
        assertNotNull(event.getEventId());
        assertEquals("CREATED", event.getEventType());
        assertEquals(tenantId, event.getTenantId());
    }
}
