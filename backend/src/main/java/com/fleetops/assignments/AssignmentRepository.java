package com.fleetops.assignments;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Repository
public interface AssignmentRepository extends JpaRepository<VehicleAssignment, UUID> {
    Page<VehicleAssignment> findAllByTenantId(UUID tenantId, Pageable pageable);
    List<VehicleAssignment> findAllByTenantIdAndVehicleIdAndStatus(UUID tenantId, UUID vehicleId, AssignmentStatus status);
    List<VehicleAssignment> findAllByTenantIdAndDriverIdAndStatus(UUID tenantId, UUID driverId, AssignmentStatus status);

    @Query("SELECT a FROM VehicleAssignment a WHERE a.tenantId = :tenantId AND a.status = 'ACTIVE' AND ((a.vehicleId = :vehicleId) OR (a.driverId = :driverId)) AND (a.endTime IS NULL OR a.endTime > :startTime)")
    List<VehicleAssignment> findConflictingAssignments(UUID tenantId, UUID vehicleId, UUID driverId, Instant startTime);
}
