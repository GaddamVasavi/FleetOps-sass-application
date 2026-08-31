package com.fleetops.users.event;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.event.EventListener;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Component;

@Component
public class UsersEventListener {
    private static final Logger log = LoggerFactory.getLogger(UsersEventListener.class);

    @Async
    @EventListener
    public void handleUsersEvent(UsersEvent event) {
        log.info("Processing asynchronous {} event for tenant: {}, entity: {}",
                event.getEventType(), event.getTenantId(), event.getEntityId());
    }
}
