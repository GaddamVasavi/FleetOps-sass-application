package com.fleetops.fleets.security;

import com.fleetops.tenant.TenantContext;
import org.springframework.stereotype.Component;
import java.util.UUID;

@Component("customFleetsSecurity")
public class FleetsSecurityEvaluator {

    public boolean canManage(UUID entityTenantId) {
        UUID currentTenant = TenantContext.getTenantId();
        if (currentTenant == null) return false;
        return currentTenant.equals(entityTenantId);
    }

    public boolean canRead(UUID entityTenantId) {
        return canManage(entityTenantId);
    }
}
