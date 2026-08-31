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
