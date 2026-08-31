package com.fleetops.support.processor;

import com.fleetops.support.event.SupportEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class SupportEventProcessor {
    private static final Logger log = LoggerFactory.getLogger(SupportEventProcessor.class);

    public void processEvent(SupportEvent event) {
        log.info("[EVENT-PROCESSOR] Domain: {}, EventId: {}, Type: {}", "support", event.getEventId(), event.getEventType());
        // Domain workflow state machine transitions
    }
}
