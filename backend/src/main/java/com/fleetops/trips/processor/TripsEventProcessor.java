package com.fleetops.trips.processor;

import com.fleetops.trips.event.TripsEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class TripsEventProcessor {
    private static final Logger log = LoggerFactory.getLogger(TripsEventProcessor.class);

    public void processEvent(TripsEvent event) {
        log.info("[EVENT-PROCESSOR] Domain: {}, EventId: {}, Type: {}", "trips", event.getEventId(), event.getEventType());
        // Domain workflow state machine transitions
    }
}
