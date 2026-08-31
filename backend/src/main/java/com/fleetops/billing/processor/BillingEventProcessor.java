package com.fleetops.billing.processor;

import com.fleetops.billing.event.BillingEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class BillingEventProcessor {
    private static final Logger log = LoggerFactory.getLogger(BillingEventProcessor.class);

    public void processEvent(BillingEvent event) {
        log.info("[EVENT-PROCESSOR] Domain: {}, EventId: {}, Type: {}", "billing", event.getEventId(), event.getEventType());
        // Domain workflow state machine transitions
    }
}
