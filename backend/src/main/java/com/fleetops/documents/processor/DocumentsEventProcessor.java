package com.fleetops.documents.processor;

import com.fleetops.documents.event.DocumentsEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class DocumentsEventProcessor {
    private static final Logger log = LoggerFactory.getLogger(DocumentsEventProcessor.class);

    public void processEvent(DocumentsEvent event) {
        log.info("[EVENT-PROCESSOR] Domain: {}, EventId: {}, Type: {}", "documents", event.getEventId(), event.getEventType());
        // Domain workflow state machine transitions
    }
}
