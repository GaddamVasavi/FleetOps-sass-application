package com.fleetops.inventory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface ProductRepository extends JpaRepository<Product, UUID> {
    Page<Product> findAllByTenantId(UUID tenantId, Pageable pageable);
    Optional<Product> findByTenantIdAndSku(UUID tenantId, String sku);
}
