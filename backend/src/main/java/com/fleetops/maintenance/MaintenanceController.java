package com.fleetops.maintenance;
import com.fleetops.common.ApiResponse;
import com.fleetops.common.PagedResponse;
import com.fleetops.tenant.TenantContext;
import jakarta.validation.Valid;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/maintenance")
public class MaintenanceController {
    private final MaintenanceService maintenanceService;
    public MaintenanceController(MaintenanceService maintenanceService) { this.maintenanceService = maintenanceService; }

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<MaintenanceWorkOrder>>> getWorkOrders(Pageable pageable) {
        UUID tenantId = TenantContext.getTenantId();
        return ResponseEntity.ok(ApiResponse.ok(PagedResponse.of(maintenanceService.getWorkOrders(tenantId, pageable))));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<MaintenanceWorkOrder>> createWorkOrder(@Valid @RequestBody MaintenanceWorkOrder wo) {
        return new ResponseEntity<>(ApiResponse.created("Work order created", maintenanceService.createWorkOrder(wo)), HttpStatus.CREATED);
    }

    @PostMapping("/{id}/complete")
    public ResponseEntity<ApiResponse<MaintenanceWorkOrder>> complete(@PathVariable UUID id, @RequestParam double downtimeHours) {
        return ResponseEntity.ok(ApiResponse.ok("Work order completed", maintenanceService.completeWorkOrder(id, downtimeHours)));
    }
}
