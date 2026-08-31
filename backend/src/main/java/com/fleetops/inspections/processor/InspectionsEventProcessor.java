package com.fleetops.inspections.processor;

import com.fleetops.inspections.event.InspectionsEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class InspectionsEventProcessor {
    private static final Logger log = LoggerFactory.getLogger(InspectionsEventProcessor.class);

    public void processEvent(InspectionsEvent event) {
        log.info("[EVENT-PROCESSOR] Domain: {}, EventId: {}, Type: {}", "inspections", event.getEventId(), event.getEventType());
        // Domain workflow state machine transitions
    }
}
