package com.fleetops.deliveries.processor;

import com.fleetops.deliveries.event.DeliveriesEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class DeliveriesEventProcessor {
    private static final Logger log = LoggerFactory.getLogger(DeliveriesEventProcessor.class);

    public void processEvent(DeliveriesEvent event) {
        log.info("[EVENT-PROCESSOR] Domain: {}, EventId: {}, Type: {}", "deliveries", event.getEventId(), event.getEventType());
        // Domain workflow state machine transitions
    }
}
