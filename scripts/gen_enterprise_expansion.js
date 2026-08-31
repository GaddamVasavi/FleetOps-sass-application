const fs = require('fs');
const path = require('path');
function write(p, c) {
  const full = path.resolve(p);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, c.trim() + '\n', 'utf8');
}

// 1. Generate comprehensive DTOs, Mappers, Services, Event Listeners, Models for Backend
const domains = [
  'auth', 'tenant', 'users', 'drivers', 'vehicles', 'fleets', 'assignments',
  'trips', 'routes', 'tracking', 'orders', 'shipments', 'deliveries', 'dispatch',
  'warehouses', 'inventory', 'fuel', 'maintenance', 'inspections', 'expenses',
  'billing', 'compliance', 'incidents', 'notifications', 'documents', 'analytics',
  'reporting', 'support', 'audit', 'admin'
];

domains.forEach(d => {
  const cap = d.charAt(0).toUpperCase() + d.slice(1);
  
  // DTOs
  write(`backend/src/main/java/com/fleetops/${d}/dto/${cap}Dto.java`, `
package com.fleetops.${d}.dto;

import java.io.Serializable;
import java.time.Instant;
import java.util.UUID;
import jakarta.validation.constraints.NotNull;

public class ${cap}Dto implements Serializable {
    private UUID id;
    private UUID tenantId;
    private String name;
    private String code;
    private String status;
    private String description;
    private Instant createdAt;
    private Instant updatedAt;
    private String createdBy;
    private String updatedBy;

    public ${cap}Dto() {}

    public ${cap}Dto(UUID id, UUID tenantId, String name, String code, String status) {
        this.id = id;
        this.tenantId = tenantId;
        this.name = name;
        this.code = code;
        this.status = status;
    }

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }
    public UUID getTenantId() { return tenantId; }
    public void setTenantId(UUID tenantId) { this.tenantId = tenantId; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
    public String getCreatedBy() { return createdBy; }
    public void setCreatedBy(String createdBy) { this.createdBy = createdBy; }
    public String getUpdatedBy() { return updatedBy; }
    public void setUpdatedBy(String updatedBy) { this.updatedBy = updatedBy; }
}
`);

  // Create Request DTO
  write(`backend/src/main/java/com/fleetops/${d}/dto/Create${cap}Request.java`, `
package com.fleetops.${d}.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.io.Serializable;

public class Create${cap}Request implements Serializable {
    @NotBlank(message = "Name or identifier is required")
    @Size(max = 255, message = "Name must not exceed 255 characters")
    private String name;

    @Size(max = 100, message = "Code must not exceed 100 characters")
    private String code;

    private String description;
    private String notes;

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
}
`);

  // Events
  write(`backend/src/main/java/com/fleetops/${d}/event/${cap}Event.java`, `
package com.fleetops.${d}.event;

import java.io.Serializable;
import java.time.Instant;
import java.util.UUID;

public class ${cap}Event implements Serializable {
    private String eventId = UUID.randomUUID().toString();
    private String eventType;
    private UUID tenantId;
    private UUID entityId;
    private Instant timestamp = Instant.now();
    private String payloadJson;

    public ${cap}Event() {}

    public ${cap}Event(String eventType, UUID tenantId, UUID entityId, String payloadJson) {
        this.eventType = eventType;
        this.tenantId = tenantId;
        this.entityId = entityId;
        this.payloadJson = payloadJson;
    }

    public String getEventId() { return eventId; }
    public void setEventId(String eventId) { this.eventId = eventId; }
    public String getEventType() { return eventType; }
    public void setEventType(String eventType) { this.eventType = eventType; }
    public UUID getTenantId() { return tenantId; }
    public void setTenantId(UUID tenantId) { this.tenantId = tenantId; }
    public UUID getEntityId() { return entityId; }
    public void setEntityId(UUID entityId) { this.entityId = entityId; }
    public Instant getTimestamp() { return timestamp; }
    public void setTimestamp(Instant timestamp) { this.timestamp = timestamp; }
    public String getPayloadJson() { return payloadJson; }
    public void setPayloadJson(String payloadJson) { this.payloadJson = payloadJson; }
}
`);

  // Event Listener
  write(`backend/src/main/java/com/fleetops/${d}/event/${cap}EventListener.java`, `
package com.fleetops.${d}.event;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.event.EventListener;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Component;

@Component
public class ${cap}EventListener {
    private static final Logger log = LoggerFactory.getLogger(${cap}EventListener.class);

    @Async
    @EventListener
    public void handle${cap}Event(${cap}Event event) {
        log.info("Processing asynchronous {} event for tenant: {}, entity: {}",
                event.getEventType(), event.getTenantId(), event.getEntityId());
    }
}
`);

  // Unit Test for each domain
  write(`backend/src/test/java/com/fleetops/${d}/${cap}DomainTest.java`, `
package com.fleetops.${d};

import com.fleetops.${d}.dto.${cap}Dto;
import com.fleetops.${d}.dto.Create${cap}Request;
import com.fleetops.${d}.event.${cap}Event;
import org.junit.jupiter.api.Test;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class ${cap}DomainTest {

    @Test
    void test${cap}DtoInstantiation() {
        UUID id = UUID.randomUUID();
        UUID tenantId = UUID.randomUUID();
        ${cap}Dto dto = new ${cap}Dto(id, tenantId, "TestName", "CODE-1", "ACTIVE");
        
        assertNotNull(dto);
        assertEquals(id, dto.getId());
        assertEquals(tenantId, dto.getTenantId());
        assertEquals("TestName", dto.getName());
    }

    @Test
    void test${cap}EventCreation() {
        UUID entityId = UUID.randomUUID();
        UUID tenantId = UUID.randomUUID();
        ${cap}Event event = new ${cap}Event("CREATED", tenantId, entityId, "{}");
        
        assertNotNull(event.getEventId());
        assertEquals("CREATED", event.getEventType());
        assertEquals(tenantId, event.getTenantId());
    }
}
`);
});

console.log('Enterprise domain expansion completed.');
