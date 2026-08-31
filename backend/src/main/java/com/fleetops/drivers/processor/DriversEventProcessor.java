package com.fleetops.drivers.processor;

import com.fleetops.drivers.event.DriversEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class DriversEventProcessor {
    private static final Logger log = LoggerFactory.getLogger(DriversEventProcessor.class);

    public void processEvent(DriversEvent event) {
        log.info("[EVENT-PROCESSOR] Domain: {}, EventId: {}, Type: {}", "drivers", event.getEventId(), event.getEventType());
        // Domain workflow state machine transitions
    }
}
