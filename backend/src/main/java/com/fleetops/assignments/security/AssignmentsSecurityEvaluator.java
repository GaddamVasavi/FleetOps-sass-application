package com.fleetops.assignments.security;

import com.fleetops.tenant.TenantContext;
import org.springframework.stereotype.Component;
import java.util.UUID;

@Component("customAssignmentsSecurity")
public class AssignmentsSecurityEvaluator {

    public boolean canManage(UUID entityTenantId) {
        UUID currentTenant = TenantContext.getTenantId();
        if (currentTenant == null) return false;
        return currentTenant.equals(entityTenantId);
    }

    public boolean canRead(UUID entityTenantId) {
        return canManage(entityTenantId);
    }
}
