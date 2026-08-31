package com.fleetops.warehouses.policy;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;
import java.util.UUID;

@Component
public class WarehousesPolicy {
    private static final Logger log = LoggerFactory.getLogger(WarehousesPolicy.class);

    public boolean canAccess(UUID tenantId, UUID userId, String permission) {
        log.debug("Checking access policy for domain: {}, tenant: {}, user: {}, perm: {}", "warehouses", tenantId, userId, permission);
        return tenantId != null && userId != null;
    }

    public boolean validateExecutionLimits(UUID tenantId, int currentCount, int maxQuota) {
        if (currentCount >= maxQuota) {
            log.warn("Quota exceeded for domain {} in tenant {}: current={}, max={}", "warehouses", tenantId, currentCount, maxQuota);
            return false;
        }
        return true;
    }
}
