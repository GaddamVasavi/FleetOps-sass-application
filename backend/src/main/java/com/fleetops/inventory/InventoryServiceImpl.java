package com.fleetops.inventory;
import com.fleetops.common.Exceptions;
import com.fleetops.tenant.TenantContext;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.UUID;

@Service
@Transactional
public class InventoryServiceImpl implements InventoryService {
    private final ProductRepository productRepository;
    private final InventoryRepository inventoryRepository;

    public InventoryServiceImpl(ProductRepository productRepository, InventoryRepository inventoryRepository) {
        this.productRepository = productRepository;
        this.inventoryRepository = inventoryRepository;
    }

    @Override
    public Product createProduct(Product product) {
        UUID tenantId = TenantContext.getTenantId();
        if (tenantId != null) product.setTenantId(tenantId);
        return productRepository.save(product);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<Product> getProducts(UUID tenantId, Pageable pageable) {
        return productRepository.findAllByTenantId(tenantId, pageable);
    }

    @Override
    public InventoryItem adjustStock(UUID warehouseId, UUID productId, int quantityDelta, String reason) {
        UUID tenantId = TenantContext.getTenantId();
        InventoryItem item = inventoryRepository.findByTenantIdAndWarehouseIdAndProductId(tenantId, warehouseId, productId)
                .orElseGet(() -> {
                    InventoryItem newItem = new InventoryItem();
                    newItem.setTenantId(tenantId);
                    newItem.setWarehouseId(warehouseId);
                    newItem.setProductId(productId);
                    return newItem;
                });

        int newQty = item.getQuantityOnHand() + quantityDelta;
        if (newQty < 0) {
            throw new Exceptions.BadRequestException("Insufficient inventory on hand");
        }
        item.setQuantityOnHand(newQty);
        item.setQuantityAvailable(newQty - item.getQuantityReserved());
        return inventoryRepository.save(item);
    }

    @Override
    @Transactional(readOnly = true)
    public List<InventoryItem> getWarehouseStock(UUID warehouseId) {
        UUID tenantId = TenantContext.getTenantId();
        return inventoryRepository.findAllByTenantIdAndWarehouseId(tenantId, warehouseId);
    }
}
