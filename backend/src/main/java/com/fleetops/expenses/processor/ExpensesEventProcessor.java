package com.fleetops.expenses.processor;

import com.fleetops.expenses.event.ExpensesEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class ExpensesEventProcessor {
    private static final Logger log = LoggerFactory.getLogger(ExpensesEventProcessor.class);

    public void processEvent(ExpensesEvent event) {
        log.info("[EVENT-PROCESSOR] Domain: {}, EventId: {}, Type: {}", "expenses", event.getEventId(), event.getEventType());
        // Domain workflow state machine transitions
    }
}
