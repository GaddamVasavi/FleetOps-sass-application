package com.fleetops.maintenance;
import com.fleetops.common.Exceptions;
import com.fleetops.tenant.TenantContext;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.util.UUID;

@Service
@Transactional
public class MaintenanceServiceImpl implements MaintenanceService {
    private final MaintenanceRepository repository;
    public MaintenanceServiceImpl(MaintenanceRepository repository) { this.repository = repository; }

    @Override
    public MaintenanceWorkOrder createWorkOrder(MaintenanceWorkOrder wo) {
        UUID tenantId = TenantContext.getTenantId();
        if (tenantId != null) wo.setTenantId(tenantId);
        if (wo.getWorkOrderNumber() == null || wo.getWorkOrderNumber().isBlank()) {
            wo.setWorkOrderNumber("WO-" + System.currentTimeMillis() % 100000);
        }
        wo.setTotalCost(wo.getLaborCost().add(wo.getPartsCost()));
        return repository.save(wo);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<MaintenanceWorkOrder> getWorkOrders(UUID tenantId, Pageable pageable) {
        return repository.findAllByTenantId(tenantId, pageable);
    }

    @Override
    public MaintenanceWorkOrder completeWorkOrder(UUID id, double downtimeHours) {
        MaintenanceWorkOrder wo = repository.findById(id)
                .orElseThrow(() -> new Exceptions.ResourceNotFoundException("Work order not found"));
        wo.setStatus("COMPLETED");
        wo.setCompletedDate(LocalDate.now());
        wo.setDowntimeHours(downtimeHours);
        return repository.save(wo);
    }
}
