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
