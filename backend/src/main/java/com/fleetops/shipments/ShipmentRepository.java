package com.fleetops.shipments;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface ShipmentRepository extends JpaRepository<Shipment, UUID> {
    Page<Shipment> findAllByTenantId(UUID tenantId, Pageable pageable);
    Optional<Shipment> findByTenantIdAndTrackingNumber(UUID tenantId, String trackingNumber);
}
