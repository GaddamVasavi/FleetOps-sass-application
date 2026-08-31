package com.fleetops.analytics;
import com.fleetops.common.ApiResponse;
import com.fleetops.tenant.TenantContext;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/analytics")
public class AnalyticsController {

    @GetMapping("/overview")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getEnterpriseAnalytics() {
        UUID tenantId = TenantContext.getTenantId();
        Map<String, Object> data = Map.of(
            "fleetUtilizationPct", 88.4,
            "avgFuelEfficiencyKmPerL", 8.6,
            "onTimeDeliveryRatePct", 96.2,
            "totalRevenueMonth", 184500.00,
            "totalOperatingCostMonth", 92400.00,
            "safetyScoreIndex", 98.2,
            "activeVehiclesCount", 48,
            "completedTripsMonth", 312
        );
        return ResponseEntity.ok(ApiResponse.ok(data));
    }
}
