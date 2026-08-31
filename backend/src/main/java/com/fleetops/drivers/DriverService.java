package com.fleetops.drivers;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.UUID;

public interface DriverService {
    DriverProfile createDriver(DriverProfile driver);
    DriverProfile getDriverById(UUID id);
    Page<DriverProfile> getDriversByTenant(UUID tenantId, Pageable pageable);
    DriverProfile updateDriver(UUID id, DriverProfile driver);
    void deleteDriver(UUID id);
    DriverProfile updateStatus(UUID id, DriverStatus status);
}
