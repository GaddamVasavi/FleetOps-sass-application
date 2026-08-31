package com.fleetops.fuel;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.UUID;

@Repository
public interface FuelTransactionRepository extends JpaRepository<FuelTransaction, UUID> {
    Page<FuelTransaction> findAllByTenantId(UUID tenantId, Pageable pageable);
}
