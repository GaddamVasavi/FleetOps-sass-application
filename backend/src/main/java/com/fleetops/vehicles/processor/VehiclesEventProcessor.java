package com.fleetops.vehicles.processor;

import com.fleetops.vehicles.event.VehiclesEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class VehiclesEventProcessor {
    private static final Logger log = LoggerFactory.getLogger(VehiclesEventProcessor.class);

    public void processEvent(VehiclesEvent event) {
        log.info("[EVENT-PROCESSOR] Domain: {}, EventId: {}, Type: {}", "vehicles", event.getEventId(), event.getEventType());
        // Domain workflow state machine transitions
    }
}
