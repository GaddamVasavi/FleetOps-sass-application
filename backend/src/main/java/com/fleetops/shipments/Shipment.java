package com.fleetops.shipments;
import com.fleetops.common.TenantAwareEntity;
import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "shipments")
public class Shipment extends TenantAwareEntity {
    @Column(name = "order_id")
    private UUID orderId;
    @Column(name = "tracking_number", nullable = false)
    private String trackingNumber;
    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false)
    private ShipmentStatus status = ShipmentStatus.CREATED;
    @Column(name = "trip_id")
    private UUID tripId;
    @Column(name = "total_weight_kg", nullable = false)
    private double totalWeightKg = 0.0;
    @Column(name = "total_volume_m3", nullable = false)
    private double totalVolumeM3 = 0.0;
    @Column(name = "packages_count", nullable = false)
    private int packagesCount = 1;
    @Column(name = "origin_address", nullable = false)
    private String originAddress;
    @Column(name = "destination_address", nullable = false)
    private String destinationAddress;
    @Column(name = "dispatched_at")
    private Instant dispatchedAt;
    @Column(name = "delivered_at")
    private Instant deliveredAt;

    public UUID getOrderId() { return orderId; }
    public void setOrderId(UUID orderId) { this.orderId = orderId; }
    public String getTrackingNumber() { return trackingNumber; }
    public void setTrackingNumber(String trackingNumber) { this.trackingNumber = trackingNumber; }
    public ShipmentStatus getStatus() { return status; }
    public void setStatus(ShipmentStatus status) { this.status = status; }
    public UUID getTripId() { return tripId; }
    public void setTripId(UUID tripId) { this.tripId = tripId; }
    public double getTotalWeightKg() { return totalWeightKg; }
    public void setTotalWeightKg(double totalWeightKg) { this.totalWeightKg = totalWeightKg; }
    public double getTotalVolumeM3() { return totalVolumeM3; }
    public void setTotalVolumeM3(double totalVolumeM3) { this.totalVolumeM3 = totalVolumeM3; }
    public int getPackagesCount() { return packagesCount; }
    public void setPackagesCount(int packagesCount) { this.packagesCount = packagesCount; }
    public String getOriginAddress() { return originAddress; }
    public void setOriginAddress(String originAddress) { this.originAddress = originAddress; }
    public String getDestinationAddress() { return destinationAddress; }
    public void setDestinationAddress(String destinationAddress) { this.destinationAddress = destinationAddress; }
    public Instant getDispatchedAt() { return dispatchedAt; }
    public void setDispatchedAt(Instant dispatchedAt) { this.dispatchedAt = dispatchedAt; }
    public Instant getDeliveredAt() { return deliveredAt; }
    public void setDeliveredAt(Instant deliveredAt) { this.deliveredAt = deliveredAt; }
}
