package com.fleetops.fleets.processor;

import com.fleetops.fleets.event.FleetsEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class FleetsEventProcessor {
    private static final Logger log = LoggerFactory.getLogger(FleetsEventProcessor.class);

    public void processEvent(FleetsEvent event) {
        log.info("[EVENT-PROCESSOR] Domain: {}, EventId: {}, Type: {}", "fleets", event.getEventId(), event.getEventType());
        // Domain workflow state machine transitions
    }
}
