package com.fleetops.expenses.listener;

import jakarta.persistence.PostPersist;
import jakarta.persistence.PostRemove;
import jakarta.persistence.PostUpdate;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class ExpensesAuditListener {
    private static final Logger log = LoggerFactory.getLogger(ExpensesAuditListener.class);

    @PostPersist
    public void onPostPersist(Object entity) {
        log.debug("[AUDIT-PERSIST] Domain: expenses, Entity created: {}", entity);
    }

    @PostUpdate
    public void onPostUpdate(Object entity) {
        log.debug("[AUDIT-UPDATE] Domain: expenses, Entity updated: {}", entity);
    }

    @PostRemove
    public void onPostRemove(Object entity) {
        log.debug("[AUDIT-REMOVE] Domain: expenses, Entity removed: {}", entity);
    }
}
