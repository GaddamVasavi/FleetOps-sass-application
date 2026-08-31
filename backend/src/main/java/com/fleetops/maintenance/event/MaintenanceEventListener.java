package com.fleetops.maintenance.event;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.event.EventListener;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Component;

@Component
public class MaintenanceEventListener {
    private static final Logger log = LoggerFactory.getLogger(MaintenanceEventListener.class);

    @Async
    @EventListener
    public void handleMaintenanceEvent(MaintenanceEvent event) {
        log.info("Processing asynchronous {} event for tenant: {}, entity: {}",
                event.getEventType(), event.getTenantId(), event.getEntityId());
    }
}
