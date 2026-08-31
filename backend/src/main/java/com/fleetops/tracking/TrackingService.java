package com.fleetops.tracking;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.List;
import java.util.UUID;

public interface TrackingService {
    VehicleLocation recordTelemetry(VehicleLocation location);
    List<VehicleLocation> getLiveFleetLocations(UUID tenantId);
    Page<VehicleLocation> getLocationHistory(UUID vehicleId, Pageable pageable);
    Geofence createGeofence(Geofence geofence);
    Page<Geofence> getGeofences(UUID tenantId, Pageable pageable);
    Page<GeofenceEvent> getGeofenceEvents(UUID tenantId, Pageable pageable);
}
