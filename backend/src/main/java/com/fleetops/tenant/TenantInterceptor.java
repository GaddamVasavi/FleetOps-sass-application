package com.fleetops.tenant;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

import java.util.UUID;

@Component
public class TenantInterceptor implements HandlerInterceptor {

    private static final String TENANT_HEADER = "X-Tenant-ID";
    private static final String TENANT_SLUG_HEADER = "X-Tenant-Slug";

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) {
        String tenantIdStr = request.getHeader(TENANT_HEADER);
        if (tenantIdStr != null && !tenantIdStr.isBlank()) {
            try {
                TenantContext.setTenantId(UUID.fromString(tenantIdStr));
            } catch (IllegalArgumentException ignored) {}
        }

        String tenantSlug = request.getHeader(TENANT_SLUG_HEADER);
        if (tenantSlug != null && !tenantSlug.isBlank()) {
            TenantContext.setTenantSlug(tenantSlug);
        }

        return true;
    }

    @Override
    public void afterCompletion(HttpServletRequest request, HttpServletResponse response, Object handler, Exception ex) {
        TenantContext.clear();
    }
}
