package com.fleetops.support.listener;

import jakarta.persistence.PostPersist;
import jakarta.persistence.PostRemove;
import jakarta.persistence.PostUpdate;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class SupportAuditListener {
    private static final Logger log = LoggerFactory.getLogger(SupportAuditListener.class);

    @PostPersist
    public void onPostPersist(Object entity) {
        log.debug("[AUDIT-PERSIST] Domain: support, Entity created: {}", entity);
    }

    @PostUpdate
    public void onPostUpdate(Object entity) {
        log.debug("[AUDIT-UPDATE] Domain: support, Entity updated: {}", entity);
    }

    @PostRemove
    public void onPostRemove(Object entity) {
        log.debug("[AUDIT-REMOVE] Domain: support, Entity removed: {}", entity);
    }
}
