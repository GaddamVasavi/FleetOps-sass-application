package com.fleetops.assignments.processor;

import com.fleetops.assignments.event.AssignmentsEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class AssignmentsEventProcessor {
    private static final Logger log = LoggerFactory.getLogger(AssignmentsEventProcessor.class);

    public void processEvent(AssignmentsEvent event) {
        log.info("[EVENT-PROCESSOR] Domain: {}, EventId: {}, Type: {}", "assignments", event.getEventId(), event.getEventType());
        // Domain workflow state machine transitions
    }
}
