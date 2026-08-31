package com.fleetops.users.processor;

import com.fleetops.users.event.UsersEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class UsersEventProcessor {
    private static final Logger log = LoggerFactory.getLogger(UsersEventProcessor.class);

    public void processEvent(UsersEvent event) {
        log.info("[EVENT-PROCESSOR] Domain: {}, EventId: {}, Type: {}", "users", event.getEventId(), event.getEventType());
        // Domain workflow state machine transitions
    }
}
