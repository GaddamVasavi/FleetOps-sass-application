package com.fleetops.inventory;
import com.fleetops.common.ApiResponse;
import com.fleetops.common.PagedResponse;
import com.fleetops.tenant.TenantContext;
import jakarta.validation.Valid;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/inventory")
public class InventoryController {
    private final InventoryService inventoryService;
    public InventoryController(InventoryService inventoryService) { this.inventoryService = inventoryService; }

    @GetMapping("/products")
    public ResponseEntity<ApiResponse<PagedResponse<Product>>> getProducts(Pageable pageable) {
        UUID tenantId = TenantContext.getTenantId();
        return ResponseEntity.ok(ApiResponse.ok(PagedResponse.of(inventoryService.getProducts(tenantId, pageable))));
    }

    @PostMapping("/products")
    public ResponseEntity<ApiResponse<Product>> createProduct(@Valid @RequestBody Product product) {
        return new ResponseEntity<>(ApiResponse.created("Product created", inventoryService.createProduct(product)), HttpStatus.CREATED);
    }

    @GetMapping("/warehouse/{warehouseId}")
    public ResponseEntity<ApiResponse<List<InventoryItem>>> getStock(@PathVariable UUID warehouseId) {
        return ResponseEntity.ok(ApiResponse.ok(inventoryService.getWarehouseStock(warehouseId)));
    }

    @PostMapping("/adjust")
    public ResponseEntity<ApiResponse<InventoryItem>> adjustStock(
            @RequestParam UUID warehouseId,
            @RequestParam UUID productId,
            @RequestParam int delta,
            @RequestParam(required = false, defaultValue = "Manual Adjustment") String reason) {
        return ResponseEntity.ok(ApiResponse.ok("Stock updated", inventoryService.adjustStock(warehouseId, productId, delta, reason)));
    }
}
