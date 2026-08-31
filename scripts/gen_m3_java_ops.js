const fs = require('fs');
const path = require('path');
function write(p, c) {
  const full = path.resolve(p);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, c.trim() + '\n', 'utf8');
}

// 1. WAREHOUSES & INVENTORY
write('backend/src/main/java/com/fleetops/warehouses/Warehouse.java', `
package com.fleetops.warehouses;
import com.fleetops.common.TenantAwareEntity;
import jakarta.persistence.*;
import java.util.UUID;

@Entity
@Table(name = "warehouses")
public class Warehouse extends TenantAwareEntity {
    @Column(name = "name", nullable = false)
    private String name;
    @Column(name = "code", nullable = false)
    private String code;
    @Column(name = "manager_user_id")
    private UUID managerUserId;
    @Column(name = "address_line1", nullable = false)
    private String addressLine1;
    @Column(name = "city", nullable = false)
    private String city;
    @Column(name = "state", nullable = false)
    private String state;
    @Column(name = "postal_code", nullable = false)
    private String postalCode;
    @Column(name = "total_capacity_sqm", nullable = false)
    private double totalCapacitySqm = 5000.0;
    @Column(name = "status", nullable = false)
    private String status = "ACTIVE";

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    public UUID getManagerUserId() { return managerUserId; }
    public void setManagerUserId(UUID managerUserId) { this.managerUserId = managerUserId; }
    public String getAddressLine1() { return addressLine1; }
    public void setAddressLine1(String addressLine1) { this.addressLine1 = addressLine1; }
    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }
    public String getState() { return state; }
    public void setState(String state) { this.state = state; }
    public String getPostalCode() { return postalCode; }
    public void setPostalCode(String postalCode) { this.postalCode = postalCode; }
    public double getTotalCapacitySqm() { return totalCapacitySqm; }
    public void setTotalCapacitySqm(double totalCapacitySqm) { this.totalCapacitySqm = totalCapacitySqm; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
`);

write('backend/src/main/java/com/fleetops/warehouses/WarehouseRepository.java', `
package com.fleetops.warehouses;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface WarehouseRepository extends JpaRepository<Warehouse, UUID> {
    Page<Warehouse> findAllByTenantId(UUID tenantId, Pageable pageable);
    Optional<Warehouse> findByTenantIdAndCode(UUID tenantId, String code);
}
`);

write('backend/src/main/java/com/fleetops/warehouses/WarehouseService.java', `
package com.fleetops.warehouses;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.UUID;

public interface WarehouseService {
    Warehouse createWarehouse(Warehouse warehouse);
    Warehouse getWarehouseById(UUID id);
    Page<Warehouse> getWarehousesByTenant(UUID tenantId, Pageable pageable);
}
`);

write('backend/src/main/java/com/fleetops/warehouses/WarehouseServiceImpl.java', `
package com.fleetops.warehouses;
import com.fleetops.common.Exceptions;
import com.fleetops.tenant.TenantContext;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.UUID;

@Service
@Transactional
public class WarehouseServiceImpl implements WarehouseService {
    private final WarehouseRepository warehouseRepository;
    public WarehouseServiceImpl(WarehouseRepository warehouseRepository) { this.warehouseRepository = warehouseRepository; }

    @Override
    public Warehouse createWarehouse(Warehouse warehouse) {
        UUID tenantId = TenantContext.getTenantId();
        if (tenantId != null) warehouse.setTenantId(tenantId);
        return warehouseRepository.save(warehouse);
    }

    @Override
    @Transactional(readOnly = true)
    public Warehouse getWarehouseById(UUID id) {
        return warehouseRepository.findById(id)
                .orElseThrow(() -> new Exceptions.ResourceNotFoundException("Warehouse not found with ID: " + id));
    }

    @Override
    @Transactional(readOnly = true)
    public Page<Warehouse> getWarehousesByTenant(UUID tenantId, Pageable pageable) {
        return warehouseRepository.findAllByTenantId(tenantId, pageable);
    }
}
`);

write('backend/src/main/java/com/fleetops/warehouses/WarehouseController.java', `
package com.fleetops.warehouses;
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
@RequestMapping("/api/v1/warehouses")
public class WarehouseController {
    private final WarehouseService warehouseService;
    public WarehouseController(WarehouseService warehouseService) { this.warehouseService = warehouseService; }

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<Warehouse>>> getWarehouses(Pageable pageable) {
        UUID tenantId = TenantContext.getTenantId();
        return ResponseEntity.ok(ApiResponse.ok(PagedResponse.of(warehouseService.getWarehousesByTenant(tenantId, pageable))));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Warehouse>> createWarehouse(@Valid @RequestBody Warehouse warehouse) {
        return new ResponseEntity<>(ApiResponse.created("Warehouse registered", warehouseService.createWarehouse(warehouse)), HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Warehouse>> getWarehouse(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.ok(warehouseService.getWarehouseById(id)));
    }
}
`);

// 2. INVENTORY & PRODUCTS
write('backend/src/main/java/com/fleetops/inventory/Product.java', `
package com.fleetops.inventory;
import com.fleetops.common.TenantAwareEntity;
import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "products")
public class Product extends TenantAwareEntity {
    @Column(name = "sku", nullable = false)
    private String sku;
    @Column(name = "name", nullable = false)
    private String name;
    @Column(name = "category", nullable = false)
    private String category = "GENERAL";
    @Column(name = "unit_of_measure", nullable = false)
    private String unitOfMeasure = "UNITS";
    @Column(name = "unit_weight_kg", nullable = false)
    private double unitWeightKg = 1.0;
    @Column(name = "unit_cost", nullable = false)
    private BigDecimal unitCost = BigDecimal.ZERO;
    @Column(name = "unit_price", nullable = false)
    private BigDecimal unitPrice = BigDecimal.ZERO;
    @Column(name = "reorder_threshold", nullable = false)
    private int reorderThreshold = 10;

    public String getSku() { return sku; }
    public void setSku(String sku) { this.sku = sku; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getUnitOfMeasure() { return unitOfMeasure; }
    public void setUnitOfMeasure(String unitOfMeasure) { this.unitOfMeasure = unitOfMeasure; }
    public double getUnitWeightKg() { return unitWeightKg; }
    public void setUnitWeightKg(double unitWeightKg) { this.unitWeightKg = unitWeightKg; }
    public BigDecimal getUnitCost() { return unitCost; }
    public void setUnitCost(BigDecimal unitCost) { this.unitCost = unitCost; }
    public BigDecimal getUnitPrice() { return unitPrice; }
    public void setUnitPrice(BigDecimal unitPrice) { this.unitPrice = unitPrice; }
    public int getReorderThreshold() { return reorderThreshold; }
    public void setReorderThreshold(int reorderThreshold) { this.reorderThreshold = reorderThreshold; }
}
`);

write('backend/src/main/java/com/fleetops/inventory/InventoryItem.java', `
package com.fleetops.inventory;
import com.fleetops.common.TenantAwareEntity;
import jakarta.persistence.*;
import java.util.UUID;

@Entity
@Table(name = "inventory")
public class InventoryItem extends TenantAwareEntity {
    @Column(name = "warehouse_id", nullable = false)
    private UUID warehouseId;
    @Column(name = "product_id", nullable = false)
    private UUID productId;
    @Column(name = "quantity_on_hand", nullable = false)
    private int quantityOnHand = 0;
    @Column(name = "quantity_reserved", nullable = false)
    private int quantityReserved = 0;
    @Column(name = "quantity_available", nullable = false)
    private int quantityAvailable = 0;
    @Column(name = "aisle")
    private String aisle;
    @Column(name = "bin")
    private String bin;

    public UUID getWarehouseId() { return warehouseId; }
    public void setWarehouseId(UUID warehouseId) { this.warehouseId = warehouseId; }
    public UUID getProductId() { return productId; }
    public void setProductId(UUID productId) { this.productId = productId; }
    public int getQuantityOnHand() { return quantityOnHand; }
    public void setQuantityOnHand(int quantityOnHand) { this.quantityOnHand = quantityOnHand; }
    public int getQuantityReserved() { return quantityReserved; }
    public void setQuantityReserved(int quantityReserved) { this.quantityReserved = quantityReserved; }
    public int getQuantityAvailable() { return quantityAvailable; }
    public void setQuantityAvailable(int quantityAvailable) { this.quantityAvailable = quantityAvailable; }
    public String getAisle() { return aisle; }
    public void setAisle(String aisle) { this.aisle = aisle; }
    public String getBin() { return bin; }
    public void setBin(String bin) { this.bin = bin; }
}
`);

write('backend/src/main/java/com/fleetops/inventory/ProductRepository.java', `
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
`);

write('backend/src/main/java/com/fleetops/inventory/InventoryRepository.java', `
package com.fleetops.inventory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface InventoryRepository extends JpaRepository<InventoryItem, UUID> {
    List<InventoryItem> findAllByTenantIdAndWarehouseId(UUID tenantId, UUID warehouseId);
    Optional<InventoryItem> findByTenantIdAndWarehouseIdAndProductId(UUID tenantId, UUID warehouseId, UUID productId);
}
`);

write('backend/src/main/java/com/fleetops/inventory/InventoryService.java', `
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
`);

write('backend/src/main/java/com/fleetops/inventory/InventoryServiceImpl.java', `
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
`);

write('backend/src/main/java/com/fleetops/inventory/InventoryController.java', `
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
`);

console.log('Warehouses and Inventory generated');
