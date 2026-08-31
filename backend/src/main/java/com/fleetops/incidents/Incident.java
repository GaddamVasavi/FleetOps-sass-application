package com.fleetops.incidents;
import com.fleetops.common.TenantAwareEntity;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "incidents")
public class Incident extends TenantAwareEntity {
    @Column(name = "incident_number", nullable = false)
    private String incidentNumber;
    @Column(name = "incident_type", nullable = false)
    private String incidentType = "ACCIDENT";
    @Column(name = "severity", nullable = false)
    private String severity = "MEDIUM";
    @Column(name = "vehicle_id")
    private UUID vehicleId;
    @Column(name = "driver_id")
    private UUID driverId;
    @Column(name = "trip_id")
    private UUID tripId;
    @Column(name = "incident_date", nullable = false)
    private Instant incidentDate = Instant.now();
    @Column(name = "location_description")
    private String locationDescription;
    @Column(name = "description", nullable = false)
    private String description;
    @Column(name = "estimated_damage_cost")
    private BigDecimal estimatedDamageCost = BigDecimal.ZERO;
    @Column(name = "status", nullable = false)
    private String status = "REPORTED";

    public String getIncidentNumber() { return incidentNumber; }
    public void setIncidentNumber(String incidentNumber) { this.incidentNumber = incidentNumber; }
    public String getIncidentType() { return incidentType; }
    public void setIncidentType(String incidentType) { this.incidentType = incidentType; }
    public String getSeverity() { return severity; }
    public void setSeverity(String severity) { this.severity = severity; }
    public UUID getVehicleId() { return vehicleId; }
    public void setVehicleId(UUID vehicleId) { this.vehicleId = vehicleId; }
    public UUID getDriverId() { return driverId; }
    public void setDriverId(UUID driverId) { this.driverId = driverId; }
    public UUID getTripId() { return tripId; }
    public void setTripId(UUID tripId) { this.tripId = tripId; }
    public Instant getIncidentDate() { return incidentDate; }
    public void setIncidentDate(Instant incidentDate) { this.incidentDate = incidentDate; }
    public String getLocationDescription() { return locationDescription; }
    public void setLocationDescription(String locationDescription) { this.locationDescription = locationDescription; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public BigDecimal getEstimatedDamageCost() { return estimatedDamageCost; }
    public void setEstimatedDamageCost(BigDecimal estimatedDamageCost) { this.estimatedDamageCost = estimatedDamageCost; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
