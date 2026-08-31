package com.fleetops.tenant.processor;

import com.fleetops.tenant.event.TenantEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class TenantEventProcessor {
    private static final Logger log = LoggerFactory.getLogger(TenantEventProcessor.class);

    public void processEvent(TenantEvent event) {
        log.info("[EVENT-PROCESSOR] Domain: {}, EventId: {}, Type: {}", "tenant", event.getEventId(), event.getEventType());
        // Domain workflow state machine transitions
    }
}
