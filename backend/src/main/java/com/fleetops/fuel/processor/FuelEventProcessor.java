package com.fleetops.fuel.processor;

import com.fleetops.fuel.event.FuelEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class FuelEventProcessor {
    private static final Logger log = LoggerFactory.getLogger(FuelEventProcessor.class);

    public void processEvent(FuelEvent event) {
        log.info("[EVENT-PROCESSOR] Domain: {}, EventId: {}, Type: {}", "fuel", event.getEventId(), event.getEventType());
        // Domain workflow state machine transitions
    }
}
