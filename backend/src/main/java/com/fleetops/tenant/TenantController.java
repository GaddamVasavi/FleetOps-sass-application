package com.fleetops.tenant;

import com.fleetops.common.ApiResponse;
import com.fleetops.common.PagedResponse;
import jakarta.validation.Valid;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/tenants")
public class TenantController {

    private final TenantService tenantService;

    public TenantController(TenantService tenantService) {
        this.tenantService = tenantService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Tenant>> registerTenant(@Valid @RequestBody Tenant tenant) {
        Tenant created = tenantService.registerTenant(tenant);
        return new ResponseEntity<>(ApiResponse.created("Tenant registered successfully", created), HttpStatus.CREATED);
    }

    @GetMapping
    @PreAuthorize("hasAuthority('ROLE_SUPER_ADMIN')")
    public ResponseEntity<ApiResponse<PagedResponse<Tenant>>> getAllTenants(Pageable pageable) {
        return ResponseEntity.ok(ApiResponse.ok(PagedResponse.of(tenantService.getAllTenants(pageable))));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Tenant>> getTenant(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.ok(tenantService.getTenantById(id)));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAuthority('ROLE_SUPER_ADMIN') or hasAuthority('TENANT_MANAGE')")
    public ResponseEntity<ApiResponse<Tenant>> updateTenant(@PathVariable UUID id, @Valid @RequestBody Tenant tenant) {
        return ResponseEntity.ok(ApiResponse.ok("Tenant updated successfully", tenantService.updateTenant(id, tenant)));
    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasAuthority('ROLE_SUPER_ADMIN')")
    public ResponseEntity<ApiResponse<Tenant>> updateStatus(@PathVariable UUID id, @RequestParam TenantStatus status) {
        return ResponseEntity.ok(ApiResponse.ok("Status updated", tenantService.updateStatus(id, status)));
    }

    @GetMapping("/{id}/settings")
    public ResponseEntity<ApiResponse<TenantSettings>> getSettings(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.ok(tenantService.getTenantSettings(id)));
    }

    @PutMapping("/{id}/settings")
    @PreAuthorize("hasAuthority('ROLE_SUPER_ADMIN') or hasAuthority('TENANT_MANAGE')")
    public ResponseEntity<ApiResponse<TenantSettings>> updateSettings(@PathVariable UUID id, @Valid @RequestBody TenantSettings settings) {
        return ResponseEntity.ok(ApiResponse.ok("Settings updated", tenantService.updateTenantSettings(id, settings)));
    }
}
