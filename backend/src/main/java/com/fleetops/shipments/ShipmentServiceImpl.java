package com.fleetops.shipments;
import com.fleetops.common.Exceptions;
import com.fleetops.tenant.TenantContext;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.UUID;

@Service
@Transactional
public class ShipmentServiceImpl implements ShipmentService {
    private final ShipmentRepository shipmentRepository;
    public ShipmentServiceImpl(ShipmentRepository shipmentRepository) { this.shipmentRepository = shipmentRepository; }

    @Override
    public Shipment createShipment(Shipment shipment) {
        UUID tenantId = TenantContext.getTenantId();
        if (tenantId != null) shipment.setTenantId(tenantId);
        if (shipment.getTrackingNumber() == null || shipment.getTrackingNumber().isBlank()) {
            shipment.setTrackingNumber("TRK-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        }
        return shipmentRepository.save(shipment);
    }

    @Override
    @Transactional(readOnly = true)
    public Shipment getShipmentById(UUID id) {
        return shipmentRepository.findById(id)
                .orElseThrow(() -> new Exceptions.ResourceNotFoundException("Shipment not found with ID: " + id));
    }

    @Override
    @Transactional(readOnly = true)
    public Page<Shipment> getShipmentsByTenant(UUID tenantId, Pageable pageable) {
        return shipmentRepository.findAllByTenantId(tenantId, pageable);
    }

    @Override
    public Shipment updateStatus(UUID id, ShipmentStatus status) {
        Shipment shipment = getShipmentById(id);
        shipment.setStatus(status);
        return shipmentRepository.save(shipment);
    }
}
