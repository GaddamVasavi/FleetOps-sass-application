package com.fleetops.shipments;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.UUID;

public interface ShipmentService {
    Shipment createShipment(Shipment shipment);
    Shipment getShipmentById(UUID id);
    Page<Shipment> getShipmentsByTenant(UUID tenantId, Pageable pageable);
    Shipment updateStatus(UUID id, ShipmentStatus status);
}
