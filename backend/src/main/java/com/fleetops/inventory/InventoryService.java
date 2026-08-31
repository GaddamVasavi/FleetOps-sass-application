package com.fleetops.inventory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.List;
import java.util.UUID;

public interface InventoryService {
    Product createProduct(Product product);
    Page<Product> getProducts(UUID tenantId, Pageable pageable);
    InventoryItem adjustStock(UUID warehouseId, UUID productId, int quantityDelta, String reason);
    List<InventoryItem> getWarehouseStock(UUID warehouseId);
}
