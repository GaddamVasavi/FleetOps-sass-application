package com.fleetops.documents.listener;

import jakarta.persistence.PostPersist;
import jakarta.persistence.PostRemove;
import jakarta.persistence.PostUpdate;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class DocumentsAuditListener {
    private static final Logger log = LoggerFactory.getLogger(DocumentsAuditListener.class);

    @PostPersist
    public void onPostPersist(Object entity) {
        log.debug("[AUDIT-PERSIST] Domain: documents, Entity created: {}", entity);
    }

    @PostUpdate
    public void onPostUpdate(Object entity) {
        log.debug("[AUDIT-UPDATE] Domain: documents, Entity updated: {}", entity);
    }

    @PostRemove
    public void onPostRemove(Object entity) {
        log.debug("[AUDIT-REMOVE] Domain: documents, Entity removed: {}", entity);
    }
}
