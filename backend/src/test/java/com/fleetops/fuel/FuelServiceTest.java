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
