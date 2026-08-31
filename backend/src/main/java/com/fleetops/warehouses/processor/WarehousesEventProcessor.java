package com.fleetops.warehouses.processor;

import com.fleetops.warehouses.event.WarehousesEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class WarehousesEventProcessor {
    private static final Logger log = LoggerFactory.getLogger(WarehousesEventProcessor.class);

    public void processEvent(WarehousesEvent event) {
        log.info("[EVENT-PROCESSOR] Domain: {}, EventId: {}, Type: {}", "warehouses", event.getEventId(), event.getEventType());
        // Domain workflow state machine transitions
    }
}
