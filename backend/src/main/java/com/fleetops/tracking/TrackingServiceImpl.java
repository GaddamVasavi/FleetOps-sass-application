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
