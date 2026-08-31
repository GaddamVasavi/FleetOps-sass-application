package com.fleetops.maintenance;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.UUID;

@Repository
public interface MaintenanceRepository extends JpaRepository<MaintenanceWorkOrder, UUID> {
    Page<MaintenanceWorkOrder> findAllByTenantId(UUID tenantId, Pageable pageable);
}
