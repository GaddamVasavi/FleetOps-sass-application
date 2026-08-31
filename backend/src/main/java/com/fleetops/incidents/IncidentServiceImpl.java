package com.fleetops.incidents;
import com.fleetops.tenant.TenantContext;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.UUID;

@Service
@Transactional
public class IncidentServiceImpl implements IncidentService {
    private final IncidentRepository repository;
    public IncidentServiceImpl(IncidentRepository repository) { this.repository = repository; }

    @Override
    public Incident reportIncident(Incident incident) {
        UUID tenantId = TenantContext.getTenantId();
        if (tenantId != null) incident.setTenantId(tenantId);
        if (incident.getIncidentNumber() == null || incident.getIncidentNumber().isBlank()) {
            incident.setIncidentNumber("INC-" + System.currentTimeMillis() % 100000);
        }
        incident.setStatus("REPORTED");
        return repository.save(incident);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<Incident> getIncidents(UUID tenantId, Pageable pageable) {
        return repository.findAllByTenantId(tenantId, pageable);
    }
}
