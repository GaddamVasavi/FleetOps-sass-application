package com.fleetops.incidents;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.UUID;

public interface IncidentService {
    Incident reportIncident(Incident incident);
    Page<Incident> getIncidents(UUID tenantId, Pageable pageable);
}
