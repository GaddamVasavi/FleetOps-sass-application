package com.fleetops.vehicles;
import com.fleetops.common.TenantAwareEntity;
import jakarta.persistence.*;
import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "vehicles")
public class Vehicle extends TenantAwareEntity {
    @Column(name = "fleet_id")
    private UUID fleetId;
    @Column(name = "registration_number", nullable = false)
    private String registrationNumber;
    @Column(name = "vin", nullable = false)
    private String vin;
    @Column(name = "make", nullable = false)
    private String make;
    @Column(name = "model", nullable = false)
    private String model;
    @Column(name = "year", nullable = false)
    private int year;
    @Enumerated(EnumType.STRING)
    @Column(name = "vehicle_type", nullable = false)
    private VehicleType vehicleType = VehicleType.TRUCK;
    @Enumerated(EnumType.STRING)
    @Column(name = "fuel_type", nullable = false)
    private FuelType fuelType = FuelType.DIESEL;
    @Column(name = "cargo_capacity_kg", nullable = false)
    private double cargoCapacityKg = 1000.0;
    @Column(name = "cargo_volume_m3", nullable = false)
    private double cargoVolumeM3 = 10.0;
    @Column(name = "current_odometer_km", nullable = false)
    private double currentOdometerKm = 0.0;
    @Column(name = "fuel_efficiency_km_per_liter")
    private double fuelEfficiencyKmPerLiter = 10.0;
    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false)
    private VehicleStatus status = VehicleStatus.AVAILABLE;
    @Column(name = "purchase_date")
    private LocalDate purchaseDate;
    @Column(name = "insurance_policy_number")
    private String insurancePolicyNumber;
    @Column(name = "insurance_expiry_date")
    private LocalDate insuranceExpiryDate;
    @Column(name = "registration_expiry_date")
    private LocalDate registrationExpiryDate;

    public UUID getFleetId() { return fleetId; }
    public void setFleetId(UUID fleetId) { this.fleetId = fleetId; }
    public String getRegistrationNumber() { return registrationNumber; }
    public void setRegistrationNumber(String registrationNumber) { this.registrationNumber = registrationNumber; }
    public String getVin() { return vin; }
    public void setVin(String vin) { this.vin = vin; }
    public String getMake() { return make; }
    public void setMake(String make) { this.make = make; }
    public String getModel() { return model; }
    public void setModel(String model) { this.model = model; }
    public int getYear() { return year; }
    public void setYear(int year) { this.year = year; }
    public VehicleType getVehicleType() { return vehicleType; }
    public void setVehicleType(VehicleType vehicleType) { this.vehicleType = vehicleType; }
    public FuelType getFuelType() { return fuelType; }
    public void setFuelType(FuelType fuelType) { this.fuelType = fuelType; }
    public double getCargoCapacityKg() { return cargoCapacityKg; }
    public void setCargoCapacityKg(double cargoCapacityKg) { this.cargoCapacityKg = cargoCapacityKg; }
    public double getCargoVolumeM3() { return cargoVolumeM3; }
    public void setCargoVolumeM3(double cargoVolumeM3) { this.cargoVolumeM3 = cargoVolumeM3; }
    public double getCurrentOdometerKm() { return currentOdometerKm; }
    public void setCurrentOdometerKm(double currentOdometerKm) { this.currentOdometerKm = currentOdometerKm; }
    public double getFuelEfficiencyKmPerLiter() { return fuelEfficiencyKmPerLiter; }
    public void setFuelEfficiencyKmPerLiter(double fuelEfficiencyKmPerLiter) { this.fuelEfficiencyKmPerLiter = fuelEfficiencyKmPerLiter; }
    public VehicleStatus getStatus() { return status; }
    public void setStatus(VehicleStatus status) { this.status = status; }
    public LocalDate getPurchaseDate() { return purchaseDate; }
    public void setPurchaseDate(LocalDate purchaseDate) { this.purchaseDate = purchaseDate; }
    public String getInsurancePolicyNumber() { return insurancePolicyNumber; }
    public void setInsurancePolicyNumber(String insurancePolicyNumber) { this.insurancePolicyNumber = insurancePolicyNumber; }
    public LocalDate getInsuranceExpiryDate() { return insuranceExpiryDate; }
    public void setInsuranceExpiryDate(LocalDate insuranceExpiryDate) { this.insuranceExpiryDate = insuranceExpiryDate; }
    public LocalDate getRegistrationExpiryDate() { return registrationExpiryDate; }
    public void setRegistrationExpiryDate(LocalDate registrationExpiryDate) { this.registrationExpiryDate = registrationExpiryDate; }
}
