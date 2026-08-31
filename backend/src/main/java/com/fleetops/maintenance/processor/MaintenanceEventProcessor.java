package com.fleetops.maintenance.processor;

import com.fleetops.maintenance.event.MaintenanceEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class MaintenanceEventProcessor {
    private static final Logger log = LoggerFactory.getLogger(MaintenanceEventProcessor.class);

    public void processEvent(MaintenanceEvent event) {
        log.info("[EVENT-PROCESSOR] Domain: {}, EventId: {}, Type: {}", "maintenance", event.getEventId(), event.getEventType());
        // Domain workflow state machine transitions
    }
}
