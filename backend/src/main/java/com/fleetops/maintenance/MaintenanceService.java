package com.fleetops.maintenance;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.UUID;

public interface MaintenanceService {
    MaintenanceWorkOrder createWorkOrder(MaintenanceWorkOrder wo);
    Page<MaintenanceWorkOrder> getWorkOrders(UUID tenantId, Pageable pageable);
    MaintenanceWorkOrder completeWorkOrder(UUID id, double downtimeHours);
}
