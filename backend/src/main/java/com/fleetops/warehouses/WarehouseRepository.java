package com.fleetops.warehouses;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface WarehouseRepository extends JpaRepository<Warehouse, UUID> {
    Page<Warehouse> findAllByTenantId(UUID tenantId, Pageable pageable);
    Optional<Warehouse> findByTenantIdAndCode(UUID tenantId, String code);
}
