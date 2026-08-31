package com.fleetops.compliance;
import com.fleetops.tenant.TenantContext;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Service
@Transactional
public class ComplianceServiceImpl implements ComplianceService {
    private final ComplianceRepository repository;
    public ComplianceServiceImpl(ComplianceRepository repository) { this.repository = repository; }

    @Override
    public ComplianceRecord createRecord(ComplianceRecord record) {
        UUID tenantId = TenantContext.getTenantId();
        if (tenantId != null) record.setTenantId(tenantId);
        if (record.getExpiryDate().isBefore(LocalDate.now())) {
            record.setStatus("EXPIRED");
        } else if (record.getExpiryDate().isBefore(LocalDate.now().plusDays(30))) {
            record.setStatus("EXPIRING_SOON");
        } else {
            record.setStatus("VALID");
        }
        return repository.save(record);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<ComplianceRecord> getRecords(UUID tenantId, Pageable pageable) {
        return repository.findAllByTenantId(tenantId, pageable);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ComplianceRecord> getExpiringRecords(UUID tenantId, int daysAhead) {
        return repository.findAllByTenantIdAndExpiryDateBefore(tenantId, LocalDate.now().plusDays(daysAhead));
    }
}
