package com.fleetops.tenant;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.UUID;

public interface TenantService {
    Tenant registerTenant(Tenant tenant);
    Tenant getTenantById(UUID id);
    Tenant getTenantBySlug(String slug);
    Page<Tenant> getAllTenants(Pageable pageable);
    Tenant updateTenant(UUID id, Tenant updatedData);
    Tenant updateStatus(UUID id, TenantStatus status);
    TenantSettings getTenantSettings(UUID tenantId);
    TenantSettings updateTenantSettings(UUID tenantId, TenantSettings settings);
}
