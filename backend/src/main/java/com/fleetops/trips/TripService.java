package com.fleetops.trips;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.UUID;

public interface TripService {
    Trip createTrip(Trip trip);
    Trip getTripById(UUID id);
    Page<Trip> getTripsByTenant(UUID tenantId, Pageable pageable);
    Trip startTrip(UUID id);
    Trip completeTrip(UUID id, double endOdometerKm, double fuelConsumedLiters);
    Trip cancelTrip(UUID id, String reason);
}
