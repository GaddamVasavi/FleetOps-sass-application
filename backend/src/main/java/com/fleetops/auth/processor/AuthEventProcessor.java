package com.fleetops.auth.processor;

import com.fleetops.auth.event.AuthEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class AuthEventProcessor {
    private static final Logger log = LoggerFactory.getLogger(AuthEventProcessor.class);

    public void processEvent(AuthEvent event) {
        log.info("[EVENT-PROCESSOR] Domain: {}, EventId: {}, Type: {}", "auth", event.getEventId(), event.getEventType());
        // Domain workflow state machine transitions
    }
}
