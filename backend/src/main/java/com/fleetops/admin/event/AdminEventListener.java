package com.fleetops.admin.event;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.event.EventListener;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Component;

@Component
public class AdminEventListener {
    private static final Logger log = LoggerFactory.getLogger(AdminEventListener.class);

    @Async
    @EventListener
    public void handleAdminEvent(AdminEvent event) {
        log.info("Processing asynchronous {} event for tenant: {}, entity: {}",
                event.getEventType(), event.getTenantId(), event.getEntityId());
    }
}
