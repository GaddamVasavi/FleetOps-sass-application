package com.fleetops.vehicles;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.UUID;

public interface VehicleService {
    Vehicle createVehicle(Vehicle vehicle);
    Vehicle getVehicleById(UUID id);
    Page<Vehicle> getVehiclesByTenant(UUID tenantId, Pageable pageable);
    Vehicle updateVehicle(UUID id, Vehicle vehicle);
    void deleteVehicle(UUID id);
    Vehicle updateStatus(UUID id, VehicleStatus status);
}
