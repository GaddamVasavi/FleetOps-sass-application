package com.fleetops.assignments;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.UUID;

public interface AssignmentService {
    VehicleAssignment createAssignment(VehicleAssignment assignment);
    VehicleAssignment getAssignmentById(UUID id);
    Page<VehicleAssignment> getAssignmentsByTenant(UUID tenantId, Pageable pageable);
    VehicleAssignment endAssignment(UUID id);
    void cancelAssignment(UUID id);
}
