const fs = require('fs');
const path = require('path');
function write(p, c) {
  const full = path.resolve(p);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, c.trim() + '\n', 'utf8');
}

write('backend/src/test/java/com/fleetops/inventory/InventoryServiceTest.java', `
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
`);

write('backend/src/test/java/com/fleetops/fuel/FuelServiceTest.java', `
package com.fleetops.fuel;

import com.fleetops.tenant.TenantContext;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class FuelServiceTest {

    @Mock private FuelTransactionRepository repository;

    @InjectMocks
    private FuelServiceImpl fuelService;

    @Test
    void testLogFuel_DetectsExcessiveVolumeAnomaly() {
        UUID tenantId = UUID.randomUUID();
        TenantContext.setTenantId(tenantId);

        FuelTransaction tx = new FuelTransaction();
        tx.setVehicleId(UUID.randomUUID());
        tx.setDriverId(UUID.randomUUID());
        tx.setQuantityLiters(850.0); // Exceeds 600L tank limit
        tx.setPricePerLiter(new BigDecimal("1.35"));
        tx.setOdometerKm(120000.0);

        when(repository.save(any(FuelTransaction.class))).thenAnswer(i -> i.getArguments()[0]);

        FuelTransaction result = fuelService.logFuel(tx);
        assertNotNull(result);
        assertTrue(result.isAnomaly());
        assertNotNull(result.getAnomalyReason());
        assertNotNull(result.getTotalCost());
    }
}
`);

write('backend/src/test/java/com/fleetops/billing/BillingServiceTest.java', `
package com.fleetops.billing;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class BillingServiceTest {

    @Mock private InvoiceRepository invoiceRepository;

    @InjectMocks
    private BillingServiceImpl billingService;

    @Test
    void testRecordPayment_UpdatesBalanceAndMarksPaid() {
        UUID invoiceId = UUID.randomUUID();
        Invoice invoice = new Invoice();
        invoice.setId(invoiceId);
        invoice.setTotalAmount(new BigDecimal("1000.00"));
        invoice.setPaidAmount(BigDecimal.ZERO);
        invoice.setBalanceAmount(new BigDecimal("1000.00"));
        invoice.setStatus("ISSUED");

        when(invoiceRepository.findById(invoiceId)).thenReturn(Optional.of(invoice));
        when(invoiceRepository.save(any(Invoice.class))).thenAnswer(i -> i.getArguments()[0]);

        Invoice updated = billingService.recordPayment(invoiceId, new BigDecimal("1000.00"));
        assertNotNull(updated);
        assertEquals(new BigDecimal("1000.00"), updated.getPaidAmount());
        assertEquals(BigDecimal.ZERO, updated.getBalanceAmount());
        assertEquals("PAID", updated.getStatus());
    }
}
`);

console.log('M3 Backend tests generated');
