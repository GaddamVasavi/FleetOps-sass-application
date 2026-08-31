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
