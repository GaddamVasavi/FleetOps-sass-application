package com.fleetops.notifications.event;

import java.io.Serializable;
import java.time.Instant;
import java.util.UUID;

public class NotificationsEvent implements Serializable {
    private String eventId = UUID.randomUUID().toString();
    private String eventType;
    private UUID tenantId;
    private UUID entityId;
    private Instant timestamp = Instant.now();
    private String payloadJson;

    public NotificationsEvent() {}

    public NotificationsEvent(String eventType, UUID tenantId, UUID entityId, String payloadJson) {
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
