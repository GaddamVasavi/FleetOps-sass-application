package com.fleetops.trips;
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
@RequestMapping("/api/v1/trips")
public class TripController {
    private final TripService tripService;
    public TripController(TripService tripService) { this.tripService = tripService; }

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<Trip>>> getTrips(Pageable pageable) {
        UUID tenantId = TenantContext.getTenantId();
        return ResponseEntity.ok(ApiResponse.ok(PagedResponse.of(tripService.getTripsByTenant(tenantId, pageable))));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Trip>> createTrip(@Valid @RequestBody Trip trip) {
        return new ResponseEntity<>(ApiResponse.created("Trip planned", tripService.createTrip(trip)), HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Trip>> getTrip(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.ok(tripService.getTripById(id)));
    }

    @PostMapping("/{id}/start")
    public ResponseEntity<ApiResponse<Trip>> startTrip(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.ok("Trip started", tripService.startTrip(id)));
    }

    @PostMapping("/{id}/complete")
    public ResponseEntity<ApiResponse<Trip>> completeTrip(
            @PathVariable UUID id,
            @RequestParam double endOdometerKm,
            @RequestParam double fuelConsumedLiters) {
        return ResponseEntity.ok(ApiResponse.ok("Trip completed", tripService.completeTrip(id, endOdometerKm, fuelConsumedLiters)));
    }
}
