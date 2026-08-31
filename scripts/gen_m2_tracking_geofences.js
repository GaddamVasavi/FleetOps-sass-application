const fs = require('fs');
const path = require('path');
function write(p, c) {
  const full = path.resolve(p);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, c.trim() + '\n', 'utf8');
}

write('backend/src/main/java/com/fleetops/tracking/VehicleLocation.java', `
package com.fleetops.tracking;
import com.fleetops.common.TenantAwareEntity;
import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "vehicle_locations")
public class VehicleLocation extends TenantAwareEntity {
    @Column(name = "vehicle_id", nullable = false)
    private UUID vehicleId;
    @Column(name = "driver_id")
    private UUID driverId;
    @Column(name = "trip_id")
    private UUID tripId;
    @Column(name = "latitude", nullable = false)
    private double latitude;
    @Column(name = "longitude", nullable = false)
    private double longitude;
    @Column(name = "speed_kmh", nullable = false)
    private double speedKmh = 0.0;
    @Column(name = "heading_degrees", nullable = false)
    private double headingDegrees = 0.0;
    @Column(name = "altitude_meters")
    private double altitudeMeters = 0.0;
    @Column(name = "engine_status", nullable = false)
    private String engineStatus = "RUNNING";
    @Column(name = "battery_level_pct")
    private double batteryLevelPct = 100.0;
    @Column(name = "fuel_level_pct")
    private double fuelLevelPct = 80.0;
    @Column(name = "timestamp", nullable = false)
    private Instant timestamp = Instant.now();

    public UUID getVehicleId() { return vehicleId; }
    public void setVehicleId(UUID vehicleId) { this.vehicleId = vehicleId; }
    public UUID getDriverId() { return driverId; }
    public void setDriverId(UUID driverId) { this.driverId = driverId; }
    public UUID getTripId() { return tripId; }
    public void setTripId(UUID tripId) { this.tripId = tripId; }
    public double getLatitude() { return latitude; }
    public void setLatitude(double latitude) { this.latitude = latitude; }
    public double getLongitude() { return longitude; }
    public void setLongitude(double longitude) { this.longitude = longitude; }
    public double getSpeedKmh() { return speedKmh; }
    public void setSpeedKmh(double speedKmh) { this.speedKmh = speedKmh; }
    public double getHeadingDegrees() { return headingDegrees; }
    public void setHeadingDegrees(double headingDegrees) { this.headingDegrees = headingDegrees; }
    public double getAltitudeMeters() { return altitudeMeters; }
    public void setAltitudeMeters(double altitudeMeters) { this.altitudeMeters = altitudeMeters; }
    public String getEngineStatus() { return engineStatus; }
    public void setEngineStatus(String engineStatus) { this.engineStatus = engineStatus; }
    public double getBatteryLevelPct() { return batteryLevelPct; }
    public void setBatteryLevelPct(double batteryLevelPct) { this.batteryLevelPct = batteryLevelPct; }
    public double getFuelLevelPct() { return fuelLevelPct; }
    public void setFuelLevelPct(double fuelLevelPct) { this.fuelLevelPct = fuelLevelPct; }
    public Instant getTimestamp() { return timestamp; }
    public void setTimestamp(Instant timestamp) { this.timestamp = timestamp; }
}
`);

write('backend/src/main/java/com/fleetops/tracking/Geofence.java', `
package com.fleetops.tracking;
import com.fleetops.common.TenantAwareEntity;
import jakarta.persistence.*;

@Entity
@Table(name = "geofences")
public class Geofence extends TenantAwareEntity {
    @Column(name = "name", nullable = false)
    private String name;
    @Column(name = "code", nullable = false)
    private String code;
    @Column(name = "description")
    private String description;
    @Column(name = "geofence_type", nullable = false)
    private String geofenceType = "CIRCULAR";
    @Column(name = "center_latitude")
    private Double centerLatitude;
    @Column(name = "center_longitude")
    private Double centerLongitude;
    @Column(name = "radius_meters")
    private Double radiusMeters = 500.0;
    @Column(name = "category", nullable = false)
    private String category = "WAREHOUSE";
    @Column(name = "alert_on_entry", nullable = false)
    private boolean alertOnEntry = true;
    @Column(name = "alert_on_exit", nullable = false)
    private boolean alertOnExit = true;
    @Column(name = "is_active", nullable = false)
    private boolean active = true;

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getGeofenceType() { return geofenceType; }
    public void setGeofenceType(String geofenceType) { this.geofenceType = geofenceType; }
    public Double getCenterLatitude() { return centerLatitude; }
    public void setCenterLatitude(Double centerLatitude) { this.centerLatitude = centerLatitude; }
    public Double getCenterLongitude() { return centerLongitude; }
    public void setCenterLongitude(Double centerLongitude) { this.centerLongitude = centerLongitude; }
    public Double getRadiusMeters() { return radiusMeters; }
    public void setRadiusMeters(Double radiusMeters) { this.radiusMeters = radiusMeters; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public boolean isAlertOnEntry() { return alertOnEntry; }
    public void setAlertOnEntry(boolean alertOnEntry) { this.alertOnEntry = alertOnEntry; }
    public boolean isAlertOnExit() { return alertOnExit; }
    public void setAlertOnExit(boolean alertOnExit) { this.alertOnExit = alertOnExit; }
    public boolean isActive() { return active; }
    public void setActive(boolean active) { this.active = active; }
}
`);

write('backend/src/main/java/com/fleetops/tracking/GeofenceEvent.java', `
package com.fleetops.tracking;
import com.fleetops.common.TenantAwareEntity;
import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "geofence_events")
public class GeofenceEvent extends TenantAwareEntity {
    @Column(name = "geofence_id", nullable = false)
    private UUID geofenceId;
    @Column(name = "vehicle_id", nullable = false)
    private UUID vehicleId;
    @Column(name = "driver_id")
    private UUID driverId;
    @Column(name = "trip_id")
    private UUID tripId;
    @Column(name = "event_type", nullable = false)
    private String eventType; // ENTRY, EXIT
    @Column(name = "latitude", nullable = false)
    private double latitude;
    @Column(name = "longitude", nullable = false)
    private double longitude;
    @Column(name = "speed_kmh")
    private double speedKmh;
    @Column(name = "timestamp", nullable = false)
    private Instant timestamp = Instant.now();

    public UUID getGeofenceId() { return geofenceId; }
    public void setGeofenceId(UUID geofenceId) { this.geofenceId = geofenceId; }
    public UUID getVehicleId() { return vehicleId; }
    public void setVehicleId(UUID vehicleId) { this.vehicleId = vehicleId; }
    public UUID getDriverId() { return driverId; }
    public void setDriverId(UUID driverId) { this.driverId = driverId; }
    public UUID getTripId() { return tripId; }
    public void setTripId(UUID tripId) { this.tripId = tripId; }
    public String getEventType() { return eventType; }
    public void setEventType(String eventType) { this.eventType = eventType; }
    public double getLatitude() { return latitude; }
    public void setLatitude(double latitude) { this.latitude = latitude; }
    public double getLongitude() { return longitude; }
    public void setLongitude(double longitude) { this.longitude = longitude; }
    public double getSpeedKmh() { return speedKmh; }
    public void setSpeedKmh(double speedKmh) { this.speedKmh = speedKmh; }
    public Instant getTimestamp() { return timestamp; }
    public void setTimestamp(Instant timestamp) { this.timestamp = timestamp; }
}
`);

write('backend/src/main/java/com/fleetops/tracking/VehicleLocationRepository.java', `
package com.fleetops.tracking;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface VehicleLocationRepository extends JpaRepository<VehicleLocation, UUID> {
    Page<VehicleLocation> findAllByVehicleIdOrderByTimestampDesc(UUID vehicleId, Pageable pageable);

    @Query("SELECT vl FROM VehicleLocation vl WHERE vl.id IN (SELECT MAX(v.id) FROM VehicleLocation v WHERE v.tenantId = :tenantId GROUP BY v.vehicleId)")
    List<VehicleLocation> findLatestLocationsByTenant(UUID tenantId);
}
`);

write('backend/src/main/java/com/fleetops/tracking/GeofenceRepository.java', `
package com.fleetops.tracking;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.UUID;

@Repository
public interface GeofenceRepository extends JpaRepository<Geofence, UUID> {
    Page<Geofence> findAllByTenantId(UUID tenantId, Pageable pageable);
    List<Geofence> findAllByTenantIdAndActiveTrue(UUID tenantId);
}
`);

write('backend/src/main/java/com/fleetops/tracking/GeofenceEventRepository.java', `
package com.fleetops.tracking;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.UUID;

@Repository
public interface GeofenceEventRepository extends JpaRepository<GeofenceEvent, UUID> {
    Page<GeofenceEvent> findAllByTenantIdOrderByTimestampDesc(UUID tenantId, Pageable pageable);
}
`);

write('backend/src/main/java/com/fleetops/tracking/TrackingService.java', `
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
`);

write('backend/src/main/java/com/fleetops/tracking/TrackingServiceImpl.java', `
package com.fleetops.tracking;
import com.fleetops.tenant.TenantContext;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Service
@Transactional
public class TrackingServiceImpl implements TrackingService {
    private final VehicleLocationRepository locationRepository;
    private final GeofenceRepository geofenceRepository;
    private final GeofenceEventRepository eventRepository;

    public TrackingServiceImpl(VehicleLocationRepository locationRepository, GeofenceRepository geofenceRepository, GeofenceEventRepository eventRepository) {
        this.locationRepository = locationRepository;
        this.geofenceRepository = geofenceRepository;
        this.eventRepository = eventRepository;
    }

    @Override
    public VehicleLocation recordTelemetry(VehicleLocation location) {
        UUID tenantId = TenantContext.getTenantId();
        if (tenantId != null) location.setTenantId(tenantId);
        if (location.getTimestamp() == null) location.setTimestamp(Instant.now());

        VehicleLocation saved = locationRepository.save(location);
        checkGeofenceBreaches(saved);
        return saved;
    }

    @Override
    @Transactional(readOnly = true)
    public List<VehicleLocation> getLiveFleetLocations(UUID tenantId) {
        return locationRepository.findLatestLocationsByTenant(tenantId);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<VehicleLocation> getLocationHistory(UUID vehicleId, Pageable pageable) {
        return locationRepository.findAllByVehicleIdOrderByTimestampDesc(vehicleId, pageable);
    }

    @Override
    public Geofence createGeofence(Geofence geofence) {
        UUID tenantId = TenantContext.getTenantId();
        if (tenantId != null) geofence.setTenantId(tenantId);
        return geofenceRepository.save(geofence);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<Geofence> getGeofences(UUID tenantId, Pageable pageable) {
        return geofenceRepository.findAllByTenantId(tenantId, pageable);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<GeofenceEvent> getGeofenceEvents(UUID tenantId, Pageable pageable) {
        return eventRepository.findAllByTenantIdOrderByTimestampDesc(tenantId, pageable);
    }

    private void checkGeofenceBreaches(VehicleLocation loc) {
        List<Geofence> geofences = geofenceRepository.findAllByTenantIdAndActiveTrue(loc.getTenantId());
        for (Geofence g : geofences) {
            if ("CIRCULAR".equalsIgnoreCase(g.getGeofenceType()) && g.getCenterLatitude() != null && g.getCenterLongitude() != null) {
                double distanceMeters = haversineMeters(loc.getLatitude(), loc.getLongitude(), g.getCenterLatitude(), g.getCenterLongitude());
                if (distanceMeters <= g.getRadiusMeters() && g.isAlertOnEntry()) {
                    GeofenceEvent ev = new GeofenceEvent();
                    ev.setTenantId(loc.getTenantId());
                    ev.setGeofenceId(g.getId());
                    ev.setVehicleId(loc.getVehicleId());
                    ev.setDriverId(loc.getDriverId());
                    ev.setTripId(loc.getTripId());
                    ev.setEventType("ENTRY");
                    ev.setLatitude(loc.getLatitude());
                    ev.setLongitude(loc.getLongitude());
                    ev.setSpeedKmh(loc.getSpeedKmh());
                    eventRepository.save(ev);
                }
            }
        }
    }

    private double haversineMeters(double lat1, double lon1, double lat2, double lon2) {
        final int R = 6371000;
        double dLat = Math.toRadians(lat2 - lat1);
        double dLon = Math.toRadians(lon2 - lon1);
        double a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
        return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    }
}
`);

write('backend/src/main/java/com/fleetops/tracking/TrackingController.java', `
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
`);

console.log('Tracking & Geofences generated');
