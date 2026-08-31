package com.fleetops.tracking;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface VehicleLocationRepository extends JpaRepository<VehicleLocation, UUID> {
    Page<VehicleLocation> findAllByVehicleIdOrderByTimestampDesc(UUID vehicleId, Pageable pageable);

    @Query("SELECT vl FROM VehicleLocation vl WHERE vl.id IN (SELECT MAX(v.id) FROM VehicleLocation v WHERE v.tenantId = :tenantId GROUP BY v.vehicleId)")
    List<VehicleLocation> findLatestLocationsByTenant(UUID tenantId);
}
