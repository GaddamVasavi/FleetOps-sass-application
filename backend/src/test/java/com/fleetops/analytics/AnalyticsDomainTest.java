package com.fleetops.analytics;

import com.fleetops.analytics.dto.AnalyticsDto;
import com.fleetops.analytics.dto.CreateAnalyticsRequest;
import com.fleetops.analytics.event.AnalyticsEvent;
import org.junit.jupiter.api.Test;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class AnalyticsDomainTest {

    @Test
    void testAnalyticsDtoInstantiation() {
        UUID id = UUID.randomUUID();
        UUID tenantId = UUID.randomUUID();
        AnalyticsDto dto = new AnalyticsDto(id, tenantId, "TestName", "CODE-1", "ACTIVE");
        
        assertNotNull(dto);
        assertEquals(id, dto.getId());
        assertEquals(tenantId, dto.getTenantId());
        assertEquals("TestName", dto.getName());
    }

    @Test
    void testAnalyticsEventCreation() {
        UUID entityId = UUID.randomUUID();
        UUID tenantId = UUID.randomUUID();
        AnalyticsEvent event = new AnalyticsEvent("CREATED", tenantId, entityId, "{}");
        
        assertNotNull(event.getEventId());
        assertEquals("CREATED", event.getEventType());
        assertEquals(tenantId, event.getTenantId());
    }
}
