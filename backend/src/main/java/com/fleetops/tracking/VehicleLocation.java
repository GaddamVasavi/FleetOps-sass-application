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
