package com.fleetops.vehicles;
import com.fleetops.common.Exceptions;
import com.fleetops.tenant.TenantContext;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.UUID;

@Service
@Transactional
public class VehicleServiceImpl implements VehicleService {
    private final VehicleRepository vehicleRepository;
    public VehicleServiceImpl(VehicleRepository vehicleRepository) { this.vehicleRepository = vehicleRepository; }

    @Override
    public Vehicle createVehicle(Vehicle vehicle) {
        UUID tenantId = TenantContext.getTenantId();
        if (tenantId != null) vehicle.setTenantId(tenantId);
        if (vehicleRepository.existsByTenantIdAndRegistrationNumber(vehicle.getTenantId(), vehicle.getRegistrationNumber())) {
            throw new Exceptions.ConflictException("Vehicle registration number already exists");
        }
        return vehicleRepository.save(vehicle);
    }

    @Override
    @Transactional(readOnly = true)
    public Vehicle getVehicleById(UUID id) {
        return vehicleRepository.findById(id)
                .orElseThrow(() -> new Exceptions.ResourceNotFoundException("Vehicle not found with ID: " + id));
    }

    @Override
    @Transactional(readOnly = true)
    public Page<Vehicle> getVehiclesByTenant(UUID tenantId, Pageable pageable) {
        return vehicleRepository.findAllByTenantId(tenantId, pageable);
    }

    @Override
    public Vehicle updateVehicle(UUID id, Vehicle updated) {
        Vehicle existing = getVehicleById(id);
        existing.setFleetId(updated.getFleetId());
        existing.setMake(updated.getMake());
        existing.setModel(updated.getModel());
        existing.setYear(updated.getYear());
        existing.setVehicleType(updated.getVehicleType());
        existing.setFuelType(updated.getFuelType());
        existing.setCargoCapacityKg(updated.getCargoCapacityKg());
        existing.setCargoVolumeM3(updated.getCargoVolumeM3());
        existing.setCurrentOdometerKm(updated.getCurrentOdometerKm());
        existing.setStatus(updated.getStatus());
        existing.setInsuranceExpiryDate(updated.getInsuranceExpiryDate());
        existing.setRegistrationExpiryDate(updated.getRegistrationExpiryDate());
        return vehicleRepository.save(existing);
    }

    @Override
    public void deleteVehicle(UUID id) {
        Vehicle vehicle = getVehicleById(id);
        vehicle.setDeleted(true);
        vehicleRepository.save(vehicle);
    }

    @Override
    public Vehicle updateStatus(UUID id, VehicleStatus status) {
        Vehicle vehicle = getVehicleById(id);
        vehicle.setStatus(status);
        return vehicleRepository.save(vehicle);
    }
}
