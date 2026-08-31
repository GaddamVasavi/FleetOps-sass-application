package com.fleetops.fuel;
import com.fleetops.common.TenantAwareEntity;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "fuel_transactions")
public class FuelTransaction extends TenantAwareEntity {
    @Column(name = "vehicle_id", nullable = false)
    private UUID vehicleId;
    @Column(name = "driver_id", nullable = false)
    private UUID driverId;
    @Column(name = "station_id")
    private UUID stationId;
    @Column(name = "trip_id")
    private UUID tripId;
    @Column(name = "fuel_type", nullable = false)
    private String fuelType = "DIESEL";
    @Column(name = "quantity_liters", nullable = false)
    private double quantityLiters;
    @Column(name = "price_per_liter", nullable = false)
    private BigDecimal pricePerLiter;
    @Column(name = "total_cost", nullable = false)
    private BigDecimal totalCost;
    @Column(name = "odometer_km", nullable = false)
    private double odometerKm;
    @Column(name = "is_anomaly", nullable = false)
    private boolean anomaly = false;
    @Column(name = "anomaly_reason")
    private String anomalyReason;
    @Column(name = "transaction_date", nullable = false)
    private Instant transactionDate = Instant.now();

    public UUID getVehicleId() { return vehicleId; }
    public void setVehicleId(UUID vehicleId) { this.vehicleId = vehicleId; }
    public UUID getDriverId() { return driverId; }
    public void setDriverId(UUID driverId) { this.driverId = driverId; }
    public UUID getStationId() { return stationId; }
    public void setStationId(UUID stationId) { this.stationId = stationId; }
    public UUID getTripId() { return tripId; }
    public void setTripId(UUID tripId) { this.tripId = tripId; }
    public String getFuelType() { return fuelType; }
    public void setFuelType(String fuelType) { this.fuelType = fuelType; }
    public double getQuantityLiters() { return quantityLiters; }
    public void setQuantityLiters(double quantityLiters) { this.quantityLiters = quantityLiters; }
    public BigDecimal getPricePerLiter() { return pricePerLiter; }
    public void setPricePerLiter(BigDecimal pricePerLiter) { this.pricePerLiter = pricePerLiter; }
    public BigDecimal getTotalCost() { return totalCost; }
    public void setTotalCost(BigDecimal totalCost) { this.totalCost = totalCost; }
    public double getOdometerKm() { return odometerKm; }
    public void setOdometerKm(double odometerKm) { this.odometerKm = odometerKm; }
    public boolean isAnomaly() { return anomaly; }
    public void setAnomaly(boolean anomaly) { this.anomaly = anomaly; }
    public String getAnomalyReason() { return anomalyReason; }
    public void setAnomalyReason(String anomalyReason) { this.anomalyReason = anomalyReason; }
    public Instant getTransactionDate() { return transactionDate; }
    public void setTransactionDate(Instant transactionDate) { this.transactionDate = transactionDate; }
}
