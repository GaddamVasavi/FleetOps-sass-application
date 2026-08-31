package com.fleetops.warehouses;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.UUID;

public interface WarehouseService {
    Warehouse createWarehouse(Warehouse warehouse);
    Warehouse getWarehouseById(UUID id);
    Page<Warehouse> getWarehousesByTenant(UUID tenantId, Pageable pageable);
}
