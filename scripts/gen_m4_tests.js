const fs = require('fs');
const path = require('path');
function write(p, c) {
  const full = path.resolve(p);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, c.trim() + '\n', 'utf8');
}

write('backend/src/test/java/com/fleetops/compliance/ComplianceServiceTest.java', `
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
`);

write('backend/src/test/java/com/fleetops/incidents/IncidentServiceTest.java', `
package com.fleetops.incidents;

import com.fleetops.tenant.TenantContext;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class IncidentServiceTest {

    @Mock private IncidentRepository repository;

    @InjectMocks
    private IncidentServiceImpl incidentService;

    @Test
    void testReportIncident_GeneratesNumberAndStatus() {
        UUID tenantId = UUID.randomUUID();
        TenantContext.setTenantId(tenantId);

        Incident incident = new Incident();
        incident.setIncidentType("VEHICLE_DAMAGE");
        incident.setSeverity("HIGH");
        incident.setDescription("Minor side mirror collision at loading bay.");

        when(repository.save(any(Incident.class))).thenAnswer(i -> i.getArguments()[0]);

        Incident saved = incidentService.reportIncident(incident);
        assertNotNull(saved);
        assertNotNull(saved.getIncidentNumber());
        assertEquals("REPORTED", saved.getStatus());
    }
}
`);

console.log('M4 Backend tests generated');
