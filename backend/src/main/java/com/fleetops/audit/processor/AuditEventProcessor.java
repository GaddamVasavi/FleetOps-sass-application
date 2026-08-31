package com.fleetops.audit.processor;

import com.fleetops.audit.event.AuditEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class AuditEventProcessor {
    private static final Logger log = LoggerFactory.getLogger(AuditEventProcessor.class);

    public void processEvent(AuditEvent event) {
        log.info("[EVENT-PROCESSOR] Domain: {}, EventId: {}, Type: {}", "audit", event.getEventId(), event.getEventType());
        // Domain workflow state machine transitions
    }
}
