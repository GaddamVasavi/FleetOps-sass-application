package com.fleetops.routes.processor;

import com.fleetops.routes.event.RoutesEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class RoutesEventProcessor {
    private static final Logger log = LoggerFactory.getLogger(RoutesEventProcessor.class);

    public void processEvent(RoutesEvent event) {
        log.info("[EVENT-PROCESSOR] Domain: {}, EventId: {}, Type: {}", "routes", event.getEventId(), event.getEventType());
        // Domain workflow state machine transitions
    }
}
