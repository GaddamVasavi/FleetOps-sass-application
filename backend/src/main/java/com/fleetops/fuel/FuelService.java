package com.fleetops.fuel;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.UUID;

public interface FuelService {
    FuelTransaction logFuel(FuelTransaction transaction);
    Page<FuelTransaction> getFuelLogs(UUID tenantId, Pageable pageable);
}
