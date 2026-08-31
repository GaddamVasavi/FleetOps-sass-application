package com.fleetops.fleets;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.UUID;

public interface FleetService {
    Fleet createFleet(Fleet fleet);
    Fleet getFleetById(UUID id);
    Page<Fleet> getFleetsByTenant(UUID tenantId, Pageable pageable);
    Fleet updateFleet(UUID id, Fleet fleet);
    void deleteFleet(UUID id);
}
