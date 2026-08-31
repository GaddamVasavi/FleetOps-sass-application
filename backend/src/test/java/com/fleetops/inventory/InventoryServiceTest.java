package com.fleetops.inventory;

import com.fleetops.common.Exceptions;
import com.fleetops.tenant.TenantContext;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class InventoryServiceTest {

    @Mock private ProductRepository productRepository;
    @Mock private InventoryRepository inventoryRepository;

    @InjectMocks
    private InventoryServiceImpl inventoryService;

    private UUID tenantId;
    private UUID warehouseId;
    private UUID productId;
    private InventoryItem inventoryItem;

    @BeforeEach
    void setUp() {
        tenantId = UUID.randomUUID();
        warehouseId = UUID.randomUUID();
        productId = UUID.randomUUID();
        TenantContext.setTenantId(tenantId);

        inventoryItem = new InventoryItem();
        inventoryItem.setTenantId(tenantId);
        inventoryItem.setWarehouseId(warehouseId);
        inventoryItem.setProductId(productId);
        inventoryItem.setQuantityOnHand(100);
        inventoryItem.setQuantityReserved(20);
        inventoryItem.setQuantityAvailable(80);
    }

    @Test
    void testAdjustStock_Increase_Success() {
        when(inventoryRepository.findByTenantIdAndWarehouseIdAndProductId(tenantId, warehouseId, productId))
                .thenReturn(Optional.of(inventoryItem));
        when(inventoryRepository.save(any(InventoryItem.class))).thenAnswer(i -> i.getArguments()[0]);

        InventoryItem result = inventoryService.adjustStock(warehouseId, productId, 50, "Received shipment");
        assertNotNull(result);
        assertEquals(150, result.getQuantityOnHand());
        assertEquals(130, result.getQuantityAvailable());
        verify(inventoryRepository).save(any(InventoryItem.class));
    }

    @Test
    void testAdjustStock_InsufficientStock_ThrowsBadRequest() {
        when(inventoryRepository.findByTenantIdAndWarehouseIdAndProductId(tenantId, warehouseId, productId))
                .thenReturn(Optional.of(inventoryItem));

        assertThrows(Exceptions.BadRequestException.class,
                () -> inventoryService.adjustStock(warehouseId, productId, -150, "Over-dispatch"));
        verify(inventoryRepository, never()).save(any(InventoryItem.class));
    }
}
