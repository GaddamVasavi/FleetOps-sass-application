package com.fleetops.admin.processor;

import com.fleetops.admin.event.AdminEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class AdminEventProcessor {
    private static final Logger log = LoggerFactory.getLogger(AdminEventProcessor.class);

    public void processEvent(AdminEvent event) {
        log.info("[EVENT-PROCESSOR] Domain: {}, EventId: {}, Type: {}", "admin", event.getEventId(), event.getEventType());
        // Domain workflow state machine transitions
    }
}
