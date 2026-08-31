package com.fleetops.vehicles;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface VehicleRepository extends JpaRepository<Vehicle, UUID> {
    Page<Vehicle> findAllByTenantId(UUID tenantId, Pageable pageable);
    Optional<Vehicle> findByTenantIdAndRegistrationNumber(UUID tenantId, String regNumber);
    boolean existsByTenantIdAndRegistrationNumber(UUID tenantId, String regNumber);
    boolean existsByTenantIdAndVin(UUID tenantId, String vin);
}
