package com.fleetops.compliance;

import com.fleetops.tenant.TenantContext;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ComplianceServiceTest {

    @Mock private ComplianceRepository repository;

    @InjectMocks
    private ComplianceServiceImpl complianceService;

    @Test
    void testCreateRecord_SetsExpiringSoonStatus() {
        UUID tenantId = UUID.randomUUID();
        TenantContext.setTenantId(tenantId);

        ComplianceRecord record = new ComplianceRecord();
        record.setEntityType("DRIVER");
        record.setEntityId(UUID.randomUUID());
        record.setRecordType("LICENSE");
        record.setDocumentNumber("CDL-10294");
        record.setIssueDate(LocalDate.now().minusYears(2));
        record.setExpiryDate(LocalDate.now().plusDays(15)); // Within 30 days

        when(repository.save(any(ComplianceRecord.class))).thenAnswer(i -> i.getArguments()[0]);

        ComplianceRecord result = complianceService.createRecord(record);
        assertNotNull(result);
        assertEquals("EXPIRING_SOON", result.getStatus());
    }

    @Test
    void testCreateRecord_SetsExpiredStatus() {
        UUID tenantId = UUID.randomUUID();
        TenantContext.setTenantId(tenantId);

        ComplianceRecord record = new ComplianceRecord();
        record.setEntityType("VEHICLE");
        record.setEntityId(UUID.randomUUID());
        record.setRecordType("INSURANCE");
        record.setDocumentNumber("POL-4412");
        record.setIssueDate(LocalDate.now().minusYears(1));
        record.setExpiryDate(LocalDate.now().minusDays(5)); // Already expired

        when(repository.save(any(ComplianceRecord.class))).thenAnswer(i -> i.getArguments()[0]);

        ComplianceRecord result = complianceService.createRecord(record);
        assertNotNull(result);
        assertEquals("EXPIRED", result.getStatus());
    }
}
