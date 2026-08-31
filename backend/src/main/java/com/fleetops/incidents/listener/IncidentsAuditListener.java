package com.fleetops.incidents.listener;

import jakarta.persistence.PostPersist;
import jakarta.persistence.PostRemove;
import jakarta.persistence.PostUpdate;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class IncidentsAuditListener {
    private static final Logger log = LoggerFactory.getLogger(IncidentsAuditListener.class);

    @PostPersist
    public void onPostPersist(Object entity) {
        log.debug("[AUDIT-PERSIST] Domain: incidents, Entity created: {}", entity);
    }

    @PostUpdate
    public void onPostUpdate(Object entity) {
        log.debug("[AUDIT-UPDATE] Domain: incidents, Entity updated: {}", entity);
    }

    @PostRemove
    public void onPostRemove(Object entity) {
        log.debug("[AUDIT-REMOVE] Domain: incidents, Entity removed: {}", entity);
    }
}
