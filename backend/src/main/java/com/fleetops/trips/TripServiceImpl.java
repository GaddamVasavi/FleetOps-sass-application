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
