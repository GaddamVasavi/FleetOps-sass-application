package com.fleetops.analytics.processor;

import com.fleetops.analytics.event.AnalyticsEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class AnalyticsEventProcessor {
    private static final Logger log = LoggerFactory.getLogger(AnalyticsEventProcessor.class);

    public void processEvent(AnalyticsEvent event) {
        log.info("[EVENT-PROCESSOR] Domain: {}, EventId: {}, Type: {}", "analytics", event.getEventId(), event.getEventType());
        // Domain workflow state machine transitions
    }
}
