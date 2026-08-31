package com.fleetops.incidents.processor;

import com.fleetops.incidents.event.IncidentsEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class IncidentsEventProcessor {
    private static final Logger log = LoggerFactory.getLogger(IncidentsEventProcessor.class);

    public void processEvent(IncidentsEvent event) {
        log.info("[EVENT-PROCESSOR] Domain: {}, EventId: {}, Type: {}", "incidents", event.getEventId(), event.getEventType());
        // Domain workflow state machine transitions
    }
}
