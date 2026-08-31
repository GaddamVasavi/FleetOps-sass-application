package com.fleetops.auth.listener;

import jakarta.persistence.PostPersist;
import jakarta.persistence.PostRemove;
import jakarta.persistence.PostUpdate;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class AuthAuditListener {
    private static final Logger log = LoggerFactory.getLogger(AuthAuditListener.class);

    @PostPersist
    public void onPostPersist(Object entity) {
        log.debug("[AUDIT-PERSIST] Domain: auth, Entity created: {}", entity);
    }

    @PostUpdate
    public void onPostUpdate(Object entity) {
        log.debug("[AUDIT-UPDATE] Domain: auth, Entity updated: {}", entity);
    }

    @PostRemove
    public void onPostRemove(Object entity) {
        log.debug("[AUDIT-REMOVE] Domain: auth, Entity removed: {}", entity);
    }
}
