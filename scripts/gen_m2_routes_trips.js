const fs = require('fs');
const path = require('path');
function write(p, c) {
  const full = path.resolve(p);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, c.trim() + '\n', 'utf8');
}

// 1. ROUTES DOMAIN
write('backend/src/main/java/com/fleetops/routes/StopType.java', `
package com.fleetops.routes;
public enum StopType { PICKUP, DELIVERY, REST_STOP, FUEL_STOP, WAREHOUSE }
`);

write('backend/src/main/java/com/fleetops/routes/Route.java', `
package com.fleetops.routes;
import com.fleetops.common.TenantAwareEntity;
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "routes")
public class Route extends TenantAwareEntity {
    @Column(name = "name", nullable = false)
    private String name;
    @Column(name = "code", nullable = false)
    private String code;
    @Column(name = "description")
    private String description;
    @Column(name = "origin_name", nullable = false)
    private String originName;
    @Column(name = "origin_latitude", nullable = false)
    private double originLatitude;
    @Column(name = "origin_longitude", nullable = false)
    private double originLongitude;
    @Column(name = "destination_name", nullable = false)
    private String destinationName;
    @Column(name = "destination_latitude", nullable = false)
    private double destinationLatitude;
    @Column(name = "destination_longitude", nullable = false)
    private double destinationLongitude;
    @Column(name = "total_distance_km", nullable = false)
    private double totalDistanceKm = 0.0;
    @Column(name = "estimated_duration_minutes", nullable = false)
    private int estimatedDurationMinutes = 0;
    @Column(name = "is_template", nullable = false)
    private boolean template = false;
    @Column(name = "is_optimized", nullable = false)
    private boolean optimized = false;

    @OneToMany(mappedBy = "route", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    @OrderBy("stopSequence ASC")
    private List<RouteStop> stops = new ArrayList<>();

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getOriginName() { return originName; }
    public void setOriginName(String originName) { this.originName = originName; }
    public double getOriginLatitude() { return originLatitude; }
    public void setOriginLatitude(double originLatitude) { this.originLatitude = originLatitude; }
    public double getOriginLongitude() { return originLongitude; }
    public void setOriginLongitude(double originLongitude) { this.originLongitude = originLongitude; }
    public String getDestinationName() { return destinationName; }
    public void setDestinationName(String destinationName) { this.destinationName = destinationName; }
    public double getDestinationLatitude() { return destinationLatitude; }
    public void setDestinationLatitude(double destinationLatitude) { this.destinationLatitude = destinationLatitude; }
    public double getDestinationLongitude() { return destinationLongitude; }
    public void setDestinationLongitude(double destinationLongitude) { this.destinationLongitude = destinationLongitude; }
    public double getTotalDistanceKm() { return totalDistanceKm; }
    public void setTotalDistanceKm(double totalDistanceKm) { this.totalDistanceKm = totalDistanceKm; }
    public int getEstimatedDurationMinutes() { return estimatedDurationMinutes; }
    public void setEstimatedDurationMinutes(int estimatedDurationMinutes) { this.estimatedDurationMinutes = estimatedDurationMinutes; }
    public boolean isTemplate() { return template; }
    public void setTemplate(boolean template) { this.template = template; }
    public boolean isOptimized() { return optimized; }
    public void setOptimized(boolean optimized) { this.optimized = optimized; }
    public List<RouteStop> getStops() { return stops; }
    public void setStops(List<RouteStop> stops) { this.stops = stops; }
}
`);

write('backend/src/main/java/com/fleetops/routes/RouteStop.java', `
package com.fleetops.routes;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fleetops.common.TenantAwareEntity;
import jakarta.persistence.*;

@Entity
@Table(name = "route_stops")
public class RouteStop extends TenantAwareEntity {
    @JsonIgnore
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "route_id", nullable = false)
    private Route route;
    @Column(name = "stop_sequence", nullable = false)
    private int stopSequence;
    @Column(name = "location_name", nullable = false)
    private String locationName;
    @Column(name = "address")
    private String address;
    @Column(name = "latitude", nullable = false)
    private double latitude;
    @Column(name = "longitude", nullable = false)
    private double longitude;
    @Enumerated(EnumType.STRING)
    @Column(name = "stop_type", nullable = false)
    private StopType stopType = StopType.DELIVERY;
    @Column(name = "estimated_service_time_minutes", nullable = false)
    private int estimatedServiceTimeMinutes = 15;

    public Route getRoute() { return route; }
    public void setRoute(Route route) { this.route = route; }
    public int getStopSequence() { return stopSequence; }
    public void setStopSequence(int stopSequence) { this.stopSequence = stopSequence; }
    public String getLocationName() { return locationName; }
    public void setLocationName(String locationName) { this.locationName = locationName; }
    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }
    public double getLatitude() { return latitude; }
    public void setLatitude(double latitude) { this.latitude = latitude; }
    public double getLongitude() { return longitude; }
    public void setLongitude(double longitude) { this.longitude = longitude; }
    public StopType getStopType() { return stopType; }
    public void setStopType(StopType stopType) { this.stopType = stopType; }
    public int getEstimatedServiceTimeMinutes() { return estimatedServiceTimeMinutes; }
    public void setEstimatedServiceTimeMinutes(int estimatedServiceTimeMinutes) { this.estimatedServiceTimeMinutes = estimatedServiceTimeMinutes; }
}
`);

write('backend/src/main/java/com/fleetops/routes/RouteRepository.java', `
package com.fleetops.routes;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface RouteRepository extends JpaRepository<Route, UUID> {
    Page<Route> findAllByTenantId(UUID tenantId, Pageable pageable);
    Optional<Route> findByTenantIdAndCode(UUID tenantId, String code);
    boolean existsByTenantIdAndCode(UUID tenantId, String code);
}
`);

write('backend/src/main/java/com/fleetops/routes/RouteService.java', `
package com.fleetops.routes;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.UUID;

public interface RouteService {
    Route createRoute(Route route);
    Route getRouteById(UUID id);
    Page<Route> getRoutesByTenant(UUID tenantId, Pageable pageable);
    Route optimizeRoute(UUID id);
}
`);

write('backend/src/main/java/com/fleetops/routes/RouteServiceImpl.java', `
package com.fleetops.routes;
import com.fleetops.common.Exceptions;
import com.fleetops.tenant.TenantContext;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.Comparator;
import java.util.UUID;

@Service
@Transactional
public class RouteServiceImpl implements RouteService {
    private final RouteRepository routeRepository;
    public RouteServiceImpl(RouteRepository routeRepository) { this.routeRepository = routeRepository; }

    @Override
    public Route createRoute(Route route) {
        UUID tenantId = TenantContext.getTenantId();
        if (tenantId != null) {
            route.setTenantId(tenantId);
            if (route.getStops() != null) {
                route.getStops().forEach(s -> {
                    s.setTenantId(tenantId);
                    s.setRoute(route);
                });
            }
        }
        if (route.getTotalDistanceKm() == 0 && route.getStops() != null && !route.getStops().isEmpty()) {
            route.setTotalDistanceKm(calculateRouteDistance(route));
            route.setEstimatedDurationMinutes((int) (route.getTotalDistanceKm() * 1.3) + route.getStops().size() * 15);
        }
        return routeRepository.save(route);
    }

    @Override
    @Transactional(readOnly = true)
    public Route getRouteById(UUID id) {
        return routeRepository.findById(id)
                .orElseThrow(() -> new Exceptions.ResourceNotFoundException("Route not found with ID: " + id));
    }

    @Override
    @Transactional(readOnly = true)
    public Page<Route> getRoutesByTenant(UUID tenantId, Pageable pageable) {
        return routeRepository.findAllByTenantId(tenantId, pageable);
    }

    @Override
    public Route optimizeRoute(UUID id) {
        Route route = getRouteById(id);
        if (route.getStops() != null && route.getStops().size() > 1) {
            route.getStops().sort(Comparator.comparingDouble(s ->
                Math.hypot(s.getLatitude() - route.getOriginLatitude(), s.getLongitude() - route.getOriginLongitude())
            ));
            for (int i = 0; i < route.getStops().size(); i++) {
                route.getStops().get(i).setStopSequence(i + 1);
            }
            route.setOptimized(true);
            route.setTotalDistanceKm(calculateRouteDistance(route));
            route.setEstimatedDurationMinutes((int) (route.getTotalDistanceKm() * 1.2) + route.getStops().size() * 12);
        }
        return routeRepository.save(route);
    }

    private double calculateRouteDistance(Route route) {
        double dist = 0;
        double currLat = route.getOriginLatitude();
        double currLon = route.getOriginLongitude();
        if (route.getStops() != null) {
            for (RouteStop stop : route.getStops()) {
                dist += haversine(currLat, currLon, stop.getLatitude(), stop.getLongitude());
                currLat = stop.getLatitude();
                currLon = stop.getLongitude();
            }
        }
        dist += haversine(currLat, currLon, route.getDestinationLatitude(), route.getDestinationLongitude());
        return Math.round(dist * 100.0) / 100.0;
    }

    private double haversine(double lat1, double lon1, double lat2, double lon2) {
        final int R = 6371; // Earth radius in km
        double latDistance = Math.toRadians(lat2 - lat1);
        double lonDistance = Math.toRadians(lon2 - lon1);
        double a = Math.sin(latDistance / 2) * Math.sin(latDistance / 2)
                + Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2))
                * Math.sin(lonDistance / 2) * Math.sin(lonDistance / 2);
        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    }
}
`);

write('backend/src/main/java/com/fleetops/routes/RouteController.java', `
package com.fleetops.routes;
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
@RequestMapping("/api/v1/routes")
public class RouteController {
    private final RouteService routeService;
    public RouteController(RouteService routeService) { this.routeService = routeService; }

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<Route>>> getRoutes(Pageable pageable) {
        UUID tenantId = TenantContext.getTenantId();
        return ResponseEntity.ok(ApiResponse.ok(PagedResponse.of(routeService.getRoutesByTenant(tenantId, pageable))));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Route>> createRoute(@Valid @RequestBody Route route) {
        return new ResponseEntity<>(ApiResponse.created("Route created", routeService.createRoute(route)), HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Route>> getRoute(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.ok(routeService.getRouteById(id)));
    }

    @PostMapping("/{id}/optimize")
    public ResponseEntity<ApiResponse<Route>> optimizeRoute(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.ok("Route optimized successfully", routeService.optimizeRoute(id)));
    }
}
`);

// 2. TRIPS DOMAIN
write('backend/src/main/java/com/fleetops/trips/TripStatus.java', `
package com.fleetops.trips;
public enum TripStatus { PLANNED, ASSIGNED, IN_PROGRESS, COMPLETED, CANCELLED, DELAYED }
`);

write('backend/src/main/java/com/fleetops/trips/Trip.java', `
package com.fleetops.trips;
import com.fleetops.common.TenantAwareEntity;
import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "trips")
public class Trip extends TenantAwareEntity {
    @Column(name = "trip_number", nullable = false)
    private String tripNumber;
    @Column(name = "route_id")
    private UUID routeId;
    @Column(name = "vehicle_id", nullable = false)
    private UUID vehicleId;
    @Column(name = "driver_id", nullable = false)
    private UUID driverId;
    @Column(name = "dispatcher_user_id")
    private UUID dispatcherUserId;
    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false)
    private TripStatus status = TripStatus.PLANNED;
    @Column(name = "scheduled_start_time", nullable = false)
    private Instant scheduledStartTime;
    @Column(name = "actual_start_time")
    private Instant actualStartTime;
    @Column(name = "scheduled_end_time")
    private Instant scheduledEndTime;
    @Column(name = "actual_end_time")
    private Instant actualEndTime;
    @Column(name = "total_planned_distance_km", nullable = false)
    private double totalPlannedDistanceKm = 0.0;
    @Column(name = "total_actual_distance_km", nullable = false)
    private double totalActualDistanceKm = 0.0;
    @Column(name = "start_odometer_km")
    private double startOdometerKm;
    @Column(name = "end_odometer_km")
    private double endOdometerKm;
    @Column(name = "fuel_consumed_liters")
    private double fuelConsumedLiters = 0.0;

    public String getTripNumber() { return tripNumber; }
    public void setTripNumber(String tripNumber) { this.tripNumber = tripNumber; }
    public UUID getRouteId() { return routeId; }
    public void setRouteId(UUID routeId) { this.routeId = routeId; }
    public UUID getVehicleId() { return vehicleId; }
    public void setVehicleId(UUID vehicleId) { this.vehicleId = vehicleId; }
    public UUID getDriverId() { return driverId; }
    public void setDriverId(UUID driverId) { this.driverId = driverId; }
    public UUID getDispatcherUserId() { return dispatcherUserId; }
    public void setDispatcherUserId(UUID dispatcherUserId) { this.dispatcherUserId = dispatcherUserId; }
    public TripStatus getStatus() { return status; }
    public void setStatus(TripStatus status) { this.status = status; }
    public Instant getScheduledStartTime() { return scheduledStartTime; }
    public void setScheduledStartTime(Instant scheduledStartTime) { this.scheduledStartTime = scheduledStartTime; }
    public Instant getActualStartTime() { return actualStartTime; }
    public void setActualStartTime(Instant actualStartTime) { this.actualStartTime = actualStartTime; }
    public Instant getScheduledEndTime() { return scheduledEndTime; }
    public void setScheduledEndTime(Instant scheduledEndTime) { this.scheduledEndTime = scheduledEndTime; }
    public Instant getActualEndTime() { return actualEndTime; }
    public void setActualEndTime(Instant actualEndTime) { this.actualEndTime = actualEndTime; }
    public double getTotalPlannedDistanceKm() { return totalPlannedDistanceKm; }
    public void setTotalPlannedDistanceKm(double totalPlannedDistanceKm) { this.totalPlannedDistanceKm = totalPlannedDistanceKm; }
    public double getTotalActualDistanceKm() { return totalActualDistanceKm; }
    public void setTotalActualDistanceKm(double totalActualDistanceKm) { this.totalActualDistanceKm = totalActualDistanceKm; }
    public double getStartOdometerKm() { return startOdometerKm; }
    public void setStartOdometerKm(double startOdometerKm) { this.startOdometerKm = startOdometerKm; }
    public double getEndOdometerKm() { return endOdometerKm; }
    public void setEndOdometerKm(double endOdometerKm) { this.endOdometerKm = endOdometerKm; }
    public double getFuelConsumedLiters() { return fuelConsumedLiters; }
    public void setFuelConsumedLiters(double fuelConsumedLiters) { this.fuelConsumedLiters = fuelConsumedLiters; }
}
`);

write('backend/src/main/java/com/fleetops/trips/TripRepository.java', `
package com.fleetops.trips;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface TripRepository extends JpaRepository<Trip, UUID> {
    Page<Trip> findAllByTenantId(UUID tenantId, Pageable pageable);
    Optional<Trip> findByTenantIdAndTripNumber(UUID tenantId, String tripNumber);
    long countByTenantIdAndStatus(UUID tenantId, TripStatus status);
}
`);

write('backend/src/main/java/com/fleetops/trips/TripService.java', `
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
`);

write('backend/src/main/java/com/fleetops/trips/TripServiceImpl.java', `
package com.fleetops.trips;
import com.fleetops.common.Exceptions;
import com.fleetops.drivers.DriverProfile;
import com.fleetops.drivers.DriverService;
import com.fleetops.drivers.DriverStatus;
import com.fleetops.tenant.TenantContext;
import com.fleetops.vehicles.Vehicle;
import com.fleetops.vehicles.VehicleService;
import com.fleetops.vehicles.VehicleStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.Instant;
import java.util.UUID;

@Service
@Transactional
public class TripServiceImpl implements TripService {
    private final TripRepository tripRepository;
    private final VehicleService vehicleService;
    private final DriverService driverService;

    public TripServiceImpl(TripRepository tripRepository, VehicleService vehicleService, DriverService driverService) {
        this.tripRepository = tripRepository;
        this.vehicleService = vehicleService;
        this.driverService = driverService;
    }

    @Override
    public Trip createTrip(Trip trip) {
        UUID tenantId = TenantContext.getTenantId();
        if (tenantId != null) trip.setTenantId(tenantId);
        if (trip.getTripNumber() == null || trip.getTripNumber().isBlank()) {
            trip.setTripNumber("TRP-" + System.currentTimeMillis() % 1000000);
        }
        trip.setStatus(TripStatus.PLANNED);
        return tripRepository.save(trip);
    }

    @Override
    @Transactional(readOnly = true)
    public Trip getTripById(UUID id) {
        return tripRepository.findById(id)
                .orElseThrow(() -> new Exceptions.ResourceNotFoundException("Trip not found with ID: " + id));
    }

    @Override
    @Transactional(readOnly = true)
    public Page<Trip> getTripsByTenant(UUID tenantId, Pageable pageable) {
        return tripRepository.findAllByTenantId(tenantId, pageable);
    }

    @Override
    public Trip startTrip(UUID id) {
        Trip trip = getTripById(id);
        trip.setStatus(TripStatus.IN_PROGRESS);
        trip.setActualStartTime(Instant.now());

        Vehicle v = vehicleService.getVehicleById(trip.getVehicleId());
        trip.setStartOdometerKm(v.getCurrentOdometerKm());
        v.setStatus(VehicleStatus.ON_TRIP);
        vehicleService.updateVehicle(v.getId(), v);

        DriverProfile d = driverService.getDriverById(trip.getDriverId());
        d.setStatus(DriverStatus.ON_TRIP);
        driverService.updateDriver(d.getId(), d);

        return tripRepository.save(trip);
    }

    @Override
    public Trip completeTrip(UUID id, double endOdometerKm, double fuelConsumedLiters) {
        Trip trip = getTripById(id);
        trip.setStatus(TripStatus.COMPLETED);
        trip.setActualEndTime(Instant.now());
        trip.setEndOdometerKm(endOdometerKm);
        trip.setFuelConsumedLiters(fuelConsumedLiters);
        double actualDist = Math.max(0, endOdometerKm - trip.getStartOdometerKm());
        trip.setTotalActualDistanceKm(actualDist);

        Vehicle v = vehicleService.getVehicleById(trip.getVehicleId());
        v.setStatus(VehicleStatus.AVAILABLE);
        v.setCurrentOdometerKm(endOdometerKm);
        vehicleService.updateVehicle(v.getId(), v);

        DriverProfile d = driverService.getDriverById(trip.getDriverId());
        d.setStatus(DriverStatus.AVAILABLE);
        d.setTotalTripsCompleted(d.getTotalTripsCompleted() + 1);
        d.setTotalDistanceDrivenKm(d.getTotalDistanceDrivenKm() + actualDist);
        driverService.updateDriver(d.getId(), d);

        return tripRepository.save(trip);
    }

    @Override
    public Trip cancelTrip(UUID id, String reason) {
        Trip trip = getTripById(id);
        trip.setStatus(TripStatus.CANCELLED);
        return tripRepository.save(trip);
    }
}
`);

write('backend/src/main/java/com/fleetops/trips/TripController.java', `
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
`);

console.log('Routes and Trips domains written');
