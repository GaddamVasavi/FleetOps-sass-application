package com.fleetops.reporting.processor;

import com.fleetops.reporting.event.ReportingEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class ReportingEventProcessor {
    private static final Logger log = LoggerFactory.getLogger(ReportingEventProcessor.class);

    public void processEvent(ReportingEvent event) {
        log.info("[EVENT-PROCESSOR] Domain: {}, EventId: {}, Type: {}", "reporting", event.getEventId(), event.getEventType());
        // Domain workflow state machine transitions
    }
}
