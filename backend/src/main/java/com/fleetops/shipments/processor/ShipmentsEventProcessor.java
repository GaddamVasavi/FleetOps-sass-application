package com.fleetops.shipments.processor;

import com.fleetops.shipments.event.ShipmentsEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class ShipmentsEventProcessor {
    private static final Logger log = LoggerFactory.getLogger(ShipmentsEventProcessor.class);

    public void processEvent(ShipmentsEvent event) {
        log.info("[EVENT-PROCESSOR] Domain: {}, EventId: {}, Type: {}", "shipments", event.getEventId(), event.getEventType());
        // Domain workflow state machine transitions
    }
}
