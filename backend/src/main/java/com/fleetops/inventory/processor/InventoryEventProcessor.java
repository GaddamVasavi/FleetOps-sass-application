package com.fleetops.inventory.processor;

import com.fleetops.inventory.event.InventoryEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class InventoryEventProcessor {
    private static final Logger log = LoggerFactory.getLogger(InventoryEventProcessor.class);

    public void processEvent(InventoryEvent event) {
        log.info("[EVENT-PROCESSOR] Domain: {}, EventId: {}, Type: {}", "inventory", event.getEventId(), event.getEventType());
        // Domain workflow state machine transitions
    }
}
