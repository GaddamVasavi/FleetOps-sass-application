package com.fleetops.drivers;
import com.fleetops.common.Exceptions;
import com.fleetops.tenant.TenantContext;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.UUID;

@Service
@Transactional
public class DriverServiceImpl implements DriverService {
    private final DriverRepository driverRepository;
    public DriverServiceImpl(DriverRepository driverRepository) { this.driverRepository = driverRepository; }

    @Override
    public DriverProfile createDriver(DriverProfile driver) {
        UUID tenantId = TenantContext.getTenantId();
        if (tenantId != null) driver.setTenantId(tenantId);
        if (driverRepository.existsByTenantIdAndEmployeeCode(driver.getTenantId(), driver.getEmployeeCode())) {
            throw new Exceptions.ConflictException("Driver with employee code already exists");
        }
        return driverRepository.save(driver);
    }

    @Override
    @Transactional(readOnly = true)
    public DriverProfile getDriverById(UUID id) {
        return driverRepository.findById(id)
                .orElseThrow(() -> new Exceptions.ResourceNotFoundException("Driver not found with ID: " + id));
    }

    @Override
    @Transactional(readOnly = true)
    public Page<DriverProfile> getDriversByTenant(UUID tenantId, Pageable pageable) {
        return driverRepository.findAllByTenantId(tenantId, pageable);
    }

    @Override
    public DriverProfile updateDriver(UUID id, DriverProfile updated) {
        DriverProfile existing = getDriverById(id);
        existing.setFirstName(updated.getFirstName());
        existing.setLastName(updated.getLastName());
        existing.setEmail(updated.getEmail());
        existing.setPhoneNumber(updated.getPhoneNumber());
        existing.setLicenseNumber(updated.getLicenseNumber());
        existing.setLicenseType(updated.getLicenseType());
        existing.setLicenseExpiryDate(updated.getLicenseExpiryDate());
        existing.setStatus(updated.getStatus());
        return driverRepository.save(existing);
    }

    @Override
    public void deleteDriver(UUID id) {
        DriverProfile driver = getDriverById(id);
        driver.setDeleted(true);
        driverRepository.save(driver);
    }

    @Override
    public DriverProfile updateStatus(UUID id, DriverStatus status) {
        DriverProfile driver = getDriverById(id);
        driver.setStatus(status);
        return driverRepository.save(driver);
    }
}
