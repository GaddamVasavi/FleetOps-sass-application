package com.fleetops.compliance.processor;

import com.fleetops.compliance.event.ComplianceEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class ComplianceEventProcessor {
    private static final Logger log = LoggerFactory.getLogger(ComplianceEventProcessor.class);

    public void processEvent(ComplianceEvent event) {
        log.info("[EVENT-PROCESSOR] Domain: {}, EventId: {}, Type: {}", "compliance", event.getEventId(), event.getEventType());
        // Domain workflow state machine transitions
    }
}
