package com.fleetops.maintenance.security;

import com.fleetops.tenant.TenantContext;
import org.springframework.stereotype.Component;
import java.util.UUID;

@Component("customMaintenanceSecurity")
public class MaintenanceSecurityEvaluator {

    public boolean canManage(UUID entityTenantId) {
        UUID currentTenant = TenantContext.getTenantId();
        if (currentTenant == null) return false;
        return currentTenant.equals(entityTenantId);
    }

    public boolean canRead(UUID entityTenantId) {
        return canManage(entityTenantId);
    }
}
