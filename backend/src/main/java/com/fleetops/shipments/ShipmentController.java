package com.fleetops.shipments;
import com.fleetops.common.ApiResponse;
import com.fleetops.common.PagedResponse;
import com.fleetops.tenant.TenantContext;
import jakarta.validation.Valid;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/shipments")
public class ShipmentController {
    private final ShipmentService shipmentService;
    public ShipmentController(ShipmentService shipmentService) { this.shipmentService = shipmentService; }

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<Shipment>>> getShipments(Pageable pageable) {
        UUID tenantId = TenantContext.getTenantId();
        return ResponseEntity.ok(ApiResponse.ok(PagedResponse.of(shipmentService.getShipmentsByTenant(tenantId, pageable))));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Shipment>> createShipment(@Valid @RequestBody Shipment shipment) {
        return new ResponseEntity<>(ApiResponse.created("Shipment created", shipmentService.createShipment(shipment)), HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Shipment>> getShipment(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.ok(shipmentService.getShipmentById(id)));
    }
}
