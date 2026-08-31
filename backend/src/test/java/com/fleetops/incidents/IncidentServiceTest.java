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
