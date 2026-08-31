package com.fleetops.tracking;
import com.fleetops.common.ApiResponse;
import com.fleetops.common.PagedResponse;
import com.fleetops.tenant.TenantContext;
import jakarta.validation.Valid;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/tracking")
public class TrackingController {
    private final TrackingService trackingService;
    public TrackingController(TrackingService trackingService) { this.trackingService = trackingService; }

    @PostMapping("/telemetry")
    public ResponseEntity<ApiResponse<VehicleLocation>> postTelemetry(@Valid @RequestBody VehicleLocation location) {
        return ResponseEntity.ok(ApiResponse.ok("Telemetry received", trackingService.recordTelemetry(location)));
    }

    @GetMapping("/live")
    public ResponseEntity<ApiResponse<List<VehicleLocation>>> getLivePositions() {
        UUID tenantId = TenantContext.getTenantId();
        return ResponseEntity.ok(ApiResponse.ok(trackingService.getLiveFleetLocations(tenantId)));
    }

    @GetMapping("/history/{vehicleId}")
    public ResponseEntity<ApiResponse<PagedResponse<VehicleLocation>>> getHistory(@PathVariable UUID vehicleId, Pageable pageable) {
        return ResponseEntity.ok(ApiResponse.ok(PagedResponse.of(trackingService.getLocationHistory(vehicleId, pageable))));
    }

    @PostMapping("/geofences")
    public ResponseEntity<ApiResponse<Geofence>> createGeofence(@Valid @RequestBody Geofence geofence) {
        return ResponseEntity.ok(ApiResponse.ok("Geofence created", trackingService.createGeofence(geofence)));
    }

    @GetMapping("/geofences")
    public ResponseEntity<ApiResponse<PagedResponse<Geofence>>> getGeofences(Pageable pageable) {
        UUID tenantId = TenantContext.getTenantId();
        return ResponseEntity.ok(ApiResponse.ok(PagedResponse.of(trackingService.getGeofences(tenantId, pageable))));
    }

    @GetMapping("/geofences/events")
    public ResponseEntity<ApiResponse<PagedResponse<GeofenceEvent>>> getGeofenceEvents(Pageable pageable) {
        UUID tenantId = TenantContext.getTenantId();
        return ResponseEntity.ok(ApiResponse.ok(PagedResponse.of(trackingService.getGeofenceEvents(tenantId, pageable))));
    }
}
