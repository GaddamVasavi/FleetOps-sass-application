package com.fleetops.assignments;

import com.fleetops.assignments.dto.AssignmentsDto;
import com.fleetops.assignments.dto.CreateAssignmentsRequest;
import com.fleetops.assignments.event.AssignmentsEvent;
import org.junit.jupiter.api.Test;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class AssignmentsDomainTest {

    @Test
    void testAssignmentsDtoInstantiation() {
        UUID id = UUID.randomUUID();
        UUID tenantId = UUID.randomUUID();
        AssignmentsDto dto = new AssignmentsDto(id, tenantId, "TestName", "CODE-1", "ACTIVE");
        
        assertNotNull(dto);
        assertEquals(id, dto.getId());
        assertEquals(tenantId, dto.getTenantId());
        assertEquals("TestName", dto.getName());
    }

    @Test
    void testAssignmentsEventCreation() {
        UUID entityId = UUID.randomUUID();
        UUID tenantId = UUID.randomUUID();
        AssignmentsEvent event = new AssignmentsEvent("CREATED", tenantId, entityId, "{}");
        
        assertNotNull(event.getEventId());
        assertEquals("CREATED", event.getEventType());
        assertEquals(tenantId, event.getTenantId());
    }
}
