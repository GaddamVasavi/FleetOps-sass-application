package com.fleetops.orders;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface OrderRepository extends JpaRepository<Order, UUID> {
    Page<Order> findAllByTenantId(UUID tenantId, Pageable pageable);
    Optional<Order> findByTenantIdAndOrderNumber(UUID tenantId, String orderNumber);
    long countByTenantIdAndStatus(UUID tenantId, OrderStatus status);
}
