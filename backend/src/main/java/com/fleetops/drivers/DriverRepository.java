package com.fleetops.drivers;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface DriverRepository extends JpaRepository<DriverProfile, UUID> {
    Page<DriverProfile> findAllByTenantId(UUID tenantId, Pageable pageable);
    Optional<DriverProfile> findByTenantIdAndEmployeeCode(UUID tenantId, String employeeCode);
    boolean existsByTenantIdAndEmployeeCode(UUID tenantId, String employeeCode);
    boolean existsByTenantIdAndLicenseNumber(UUID tenantId, String licenseNumber);
}
