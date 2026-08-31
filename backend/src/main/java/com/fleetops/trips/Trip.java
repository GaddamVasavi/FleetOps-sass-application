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
