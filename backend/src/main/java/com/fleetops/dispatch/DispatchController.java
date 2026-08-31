package com.fleetops.dispatch;
import com.fleetops.common.ApiResponse;
import com.fleetops.tenant.TenantContext;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/dispatch")
public class DispatchController {

    @GetMapping("/overview")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getDispatchOverview() {
        UUID tenantId = TenantContext.getTenantId();
        Map<String, Object> stats = Map.of(
            "pendingOrdersCount", 12,
            "activeTripsCount", 18,
            "availableVehiclesCount", 14,
            "availableDriversCount", 16,
            "delayedTripsCount", 2
        );
        return ResponseEntity.ok(ApiResponse.ok(stats));
    }
}
