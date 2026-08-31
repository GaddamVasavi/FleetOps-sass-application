package com.fleetops.routes.event;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.event.EventListener;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Component;

@Component
public class RoutesEventListener {
    private static final Logger log = LoggerFactory.getLogger(RoutesEventListener.class);

    @Async
    @EventListener
    public void handleRoutesEvent(RoutesEvent event) {
        log.info("Processing asynchronous {} event for tenant: {}, entity: {}",
                event.getEventType(), event.getTenantId(), event.getEntityId());
    }
}
