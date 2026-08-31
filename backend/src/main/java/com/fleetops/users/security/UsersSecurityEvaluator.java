package com.fleetops.users.security;

import com.fleetops.tenant.TenantContext;
import org.springframework.stereotype.Component;
import java.util.UUID;

@Component("customUsersSecurity")
public class UsersSecurityEvaluator {

    public boolean canManage(UUID entityTenantId) {
        UUID currentTenant = TenantContext.getTenantId();
        if (currentTenant == null) return false;
        return currentTenant.equals(entityTenantId);
    }

    public boolean canRead(UUID entityTenantId) {
        return canManage(entityTenantId);
    }
}
