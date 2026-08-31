package com.fleetops.orders.processor;

import com.fleetops.orders.event.OrdersEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class OrdersEventProcessor {
    private static final Logger log = LoggerFactory.getLogger(OrdersEventProcessor.class);

    public void processEvent(OrdersEvent event) {
        log.info("[EVENT-PROCESSOR] Domain: {}, EventId: {}, Type: {}", "orders", event.getEventId(), event.getEventType());
        // Domain workflow state machine transitions
    }
}
