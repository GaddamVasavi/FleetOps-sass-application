package com.fleetops.tracking.processor;

import com.fleetops.tracking.event.TrackingEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class TrackingEventProcessor {
    private static final Logger log = LoggerFactory.getLogger(TrackingEventProcessor.class);

    public void processEvent(TrackingEvent event) {
        log.info("[EVENT-PROCESSOR] Domain: {}, EventId: {}, Type: {}", "tracking", event.getEventId(), event.getEventType());
        // Domain workflow state machine transitions
    }
}
