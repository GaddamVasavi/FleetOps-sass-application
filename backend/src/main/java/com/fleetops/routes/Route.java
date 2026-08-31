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
