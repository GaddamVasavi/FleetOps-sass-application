package com.fleetops.drivers;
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
@RequestMapping("/api/v1/drivers")
public class DriverController {
    private final DriverService driverService;
    public DriverController(DriverService driverService) { this.driverService = driverService; }

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<DriverProfile>>> getDrivers(Pageable pageable) {
        UUID tenantId = TenantContext.getTenantId();
        return ResponseEntity.ok(ApiResponse.ok(PagedResponse.of(driverService.getDriversByTenant(tenantId, pageable))));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<DriverProfile>> createDriver(@Valid @RequestBody DriverProfile driver) {
        return new ResponseEntity<>(ApiResponse.created("Driver created", driverService.createDriver(driver)), HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<DriverProfile>> getDriver(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.ok(driverService.getDriverById(id)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<DriverProfile>> updateDriver(@PathVariable UUID id, @Valid @RequestBody DriverProfile driver) {
        return ResponseEntity.ok(ApiResponse.ok("Driver updated", driverService.updateDriver(id, driver)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteDriver(@PathVariable UUID id) {
        driverService.deleteDriver(id);
        return ResponseEntity.ok(ApiResponse.ok("Driver deleted", null));
    }
}
