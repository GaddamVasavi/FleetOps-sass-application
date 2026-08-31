package com.fleetops.fleets;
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
@RequestMapping("/api/v1/fleets")
public class FleetController {
    private final FleetService fleetService;
    public FleetController(FleetService fleetService) { this.fleetService = fleetService; }

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<Fleet>>> getFleets(Pageable pageable) {
        UUID tenantId = TenantContext.getTenantId();
        return ResponseEntity.ok(ApiResponse.ok(PagedResponse.of(fleetService.getFleetsByTenant(tenantId, pageable))));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Fleet>> createFleet(@Valid @RequestBody Fleet fleet) {
        return new ResponseEntity<>(ApiResponse.created("Fleet created", fleetService.createFleet(fleet)), HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Fleet>> getFleet(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.ok(fleetService.getFleetById(id)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Fleet>> updateFleet(@PathVariable UUID id, @Valid @RequestBody Fleet fleet) {
        return ResponseEntity.ok(ApiResponse.ok("Fleet updated", fleetService.updateFleet(id, fleet)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteFleet(@PathVariable UUID id) {
        fleetService.deleteFleet(id);
        return ResponseEntity.ok(ApiResponse.ok("Fleet deleted", null));
    }
}
