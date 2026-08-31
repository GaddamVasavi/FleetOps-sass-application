package com.fleetops.notifications.processor;

import com.fleetops.notifications.event.NotificationsEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class NotificationsEventProcessor {
    private static final Logger log = LoggerFactory.getLogger(NotificationsEventProcessor.class);

    public void processEvent(NotificationsEvent event) {
        log.info("[EVENT-PROCESSOR] Domain: {}, EventId: {}, Type: {}", "notifications", event.getEventId(), event.getEventType());
        // Domain workflow state machine transitions
    }
}
