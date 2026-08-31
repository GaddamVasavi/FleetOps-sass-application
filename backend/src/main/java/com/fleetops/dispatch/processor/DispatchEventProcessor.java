package com.fleetops.dispatch.processor;

import com.fleetops.dispatch.event.DispatchEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class DispatchEventProcessor {
    private static final Logger log = LoggerFactory.getLogger(DispatchEventProcessor.class);

    public void processEvent(DispatchEvent event) {
        log.info("[EVENT-PROCESSOR] Domain: {}, EventId: {}, Type: {}", "dispatch", event.getEventId(), event.getEventType());
        // Domain workflow state machine transitions
    }
}
