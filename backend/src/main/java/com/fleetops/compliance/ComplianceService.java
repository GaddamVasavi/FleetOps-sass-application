package com.fleetops.compliance;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.List;
import java.util.UUID;

public interface ComplianceService {
    ComplianceRecord createRecord(ComplianceRecord record);
    Page<ComplianceRecord> getRecords(UUID tenantId, Pageable pageable);
    List<ComplianceRecord> getExpiringRecords(UUID tenantId, int daysAhead);
}
