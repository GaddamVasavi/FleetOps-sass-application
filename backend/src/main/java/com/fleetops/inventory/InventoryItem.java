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
