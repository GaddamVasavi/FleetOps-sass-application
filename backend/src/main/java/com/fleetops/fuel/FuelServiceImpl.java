package com.fleetops.fuel;
import com.fleetops.tenant.TenantContext;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.util.UUID;

@Service
@Transactional
public class FuelServiceImpl implements FuelService {
    private final FuelTransactionRepository repository;
    public FuelServiceImpl(FuelTransactionRepository repository) { this.repository = repository; }

    @Override
    public FuelTransaction logFuel(FuelTransaction transaction) {
        UUID tenantId = TenantContext.getTenantId();
        if (tenantId != null) transaction.setTenantId(tenantId);
        if (transaction.getTotalCost() == null && transaction.getPricePerLiter() != null) {
            transaction.setTotalCost(transaction.getPricePerLiter().multiply(BigDecimal.valueOf(transaction.getQuantityLiters())));
        }
        if (transaction.getQuantityLiters() > 600.0) {
            transaction.setAnomaly(true);
            transaction.setAnomalyReason("Fuel volume exceeds single-tank capacity limits");
        }
        return repository.save(transaction);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<FuelTransaction> getFuelLogs(UUID tenantId, Pageable pageable) {
        return repository.findAllByTenantId(tenantId, pageable);
    }
}
