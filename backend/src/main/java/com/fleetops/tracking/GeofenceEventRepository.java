package com.fleetops.tracking;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.UUID;

@Repository
public interface GeofenceEventRepository extends JpaRepository<GeofenceEvent, UUID> {
    Page<GeofenceEvent> findAllByTenantIdOrderByTimestampDesc(UUID tenantId, Pageable pageable);
}
