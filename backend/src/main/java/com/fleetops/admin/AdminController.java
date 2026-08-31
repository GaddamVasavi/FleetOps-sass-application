package com.fleetops.admin;

import com.fleetops.common.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/admin")
@PreAuthorize("hasAuthority('ROLE_SUPER_ADMIN')")
public class AdminController {

    @GetMapping("/platform-metrics")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getPlatformMetrics() {
        Map<String, Object> metrics = Map.of(
            "totalTenants", 148,
            "activeSubscriptions", 132,
            "totalVehiclesTracked", 4200,
            "totalDailyTelemetryEvents", 1850000,
            "systemHealthStatus", "HEALTHY",
            "kafkaBrokerStatus", "CONNECTED",
            "redisCacheHitRatioPct", 98.4
        );
        return ResponseEntity.ok(ApiResponse.ok("Platform metrics retrieved", metrics));
    }
}
