const fs = require('fs');
const path = require('path');
function write(p, c) {
  const full = path.resolve(p);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, c.trim() + '\n', 'utf8');
}

// 1. ASSIGNMENTS DOMAIN
write('backend/src/main/java/com/fleetops/assignments/AssignmentStatus.java', `
package com.fleetops.assignments;
public enum AssignmentStatus { ACTIVE, COMPLETED, CANCELLED }
`);

write('backend/src/main/java/com/fleetops/assignments/VehicleAssignment.java', `
package com.fleetops.assignments;
import com.fleetops.common.TenantAwareEntity;
import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "vehicle_assignments")
public class VehicleAssignment extends TenantAwareEntity {
    @Column(name = "vehicle_id", nullable = false)
    private UUID vehicleId;
    @Column(name = "driver_id", nullable = false)
    private UUID driverId;
    @Column(name = "assigned_by_user_id")
    private UUID assignedByUserId;
    @Column(name = "start_time", nullable = false)
    private Instant startTime;
    @Column(name = "end_time")
    private Instant endTime;
    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false)
    private AssignmentStatus status = AssignmentStatus.ACTIVE;
    @Column(name = "notes")
    private String notes;

    public UUID getVehicleId() { return vehicleId; }
    public void setVehicleId(UUID vehicleId) { this.vehicleId = vehicleId; }
    public UUID getDriverId() { return driverId; }
    public void setDriverId(UUID driverId) { this.driverId = driverId; }
    public UUID getAssignedByUserId() { return assignedByUserId; }
    public void setAssignedByUserId(UUID assignedByUserId) { this.assignedByUserId = assignedByUserId; }
    public Instant getStartTime() { return startTime; }
    public void setStartTime(Instant startTime) { this.startTime = startTime; }
    public Instant getEndTime() { return endTime; }
    public void setEndTime(Instant endTime) { this.endTime = endTime; }
    public AssignmentStatus getStatus() { return status; }
    public void setStatus(AssignmentStatus status) { this.status = status; }
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
}
`);

write('backend/src/main/java/com/fleetops/assignments/AssignmentRepository.java', `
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
`);

write('backend/src/main/java/com/fleetops/assignments/AssignmentService.java', `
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
`);

write('backend/src/main/java/com/fleetops/assignments/AssignmentServiceImpl.java', `
package com.fleetops.assignments;
import com.fleetops.common.Exceptions;
import com.fleetops.drivers.DriverProfile;
import com.fleetops.drivers.DriverService;
import com.fleetops.drivers.DriverStatus;
import com.fleetops.tenant.TenantContext;
import com.fleetops.vehicles.Vehicle;
import com.fleetops.vehicles.VehicleService;
import com.fleetops.vehicles.VehicleStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Service
@Transactional
public class AssignmentServiceImpl implements AssignmentService {
    private final AssignmentRepository assignmentRepository;
    private final VehicleService vehicleService;
    private final DriverService driverService;

    public AssignmentServiceImpl(AssignmentRepository assignmentRepository, VehicleService vehicleService, DriverService driverService) {
        this.assignmentRepository = assignmentRepository;
        this.vehicleService = vehicleService;
        this.driverService = driverService;
    }

    @Override
    public VehicleAssignment createAssignment(VehicleAssignment assignment) {
        UUID tenantId = TenantContext.getTenantId();
        if (tenantId != null) assignment.setTenantId(tenantId);
        if (assignment.getStartTime() == null) assignment.setStartTime(Instant.now());

        List<VehicleAssignment> conflicts = assignmentRepository.findConflictingAssignments(
                assignment.getTenantId(), assignment.getVehicleId(), assignment.getDriverId(), assignment.getStartTime());
        if (!conflicts.isEmpty()) {
            throw new Exceptions.ConflictException("Conflict detected: Driver or Vehicle is already assigned during this period.");
        }

        Vehicle vehicle = vehicleService.getVehicleById(assignment.getVehicleId());
        vehicle.setStatus(VehicleStatus.ASSIGNED);
        vehicleService.updateVehicle(vehicle.getId(), vehicle);

        DriverProfile driver = driverService.getDriverById(assignment.getDriverId());
        driver.setStatus(DriverStatus.ASSIGNED);
        driverService.updateDriver(driver.getId(), driver);

        assignment.setStatus(AssignmentStatus.ACTIVE);
        return assignmentRepository.save(assignment);
    }

    @Override
    @Transactional(readOnly = true)
    public VehicleAssignment getAssignmentById(UUID id) {
        return assignmentRepository.findById(id)
                .orElseThrow(() -> new Exceptions.ResourceNotFoundException("Assignment not found with ID: " + id));
    }

    @Override
    @Transactional(readOnly = true)
    public Page<VehicleAssignment> getAssignmentsByTenant(UUID tenantId, Pageable pageable) {
        return assignmentRepository.findAllByTenantId(tenantId, pageable);
    }

    @Override
    public VehicleAssignment endAssignment(UUID id) {
        VehicleAssignment assignment = getAssignmentById(id);
        assignment.setStatus(AssignmentStatus.COMPLETED);
        assignment.setEndTime(Instant.now());

        Vehicle vehicle = vehicleService.getVehicleById(assignment.getVehicleId());
        vehicle.setStatus(VehicleStatus.AVAILABLE);
        vehicleService.updateVehicle(vehicle.getId(), vehicle);

        DriverProfile driver = driverService.getDriverById(assignment.getDriverId());
        driver.setStatus(DriverStatus.AVAILABLE);
        driverService.updateDriver(driver.getId(), driver);

        return assignmentRepository.save(assignment);
    }

    @Override
    public void cancelAssignment(UUID id) {
        VehicleAssignment assignment = getAssignmentById(id);
        assignment.setStatus(AssignmentStatus.CANCELLED);
        assignment.setDeleted(true);
        assignmentRepository.save(assignment);
    }
}
`);

write('backend/src/main/java/com/fleetops/assignments/AssignmentController.java', `
package com.fleetops.assignments;
import com.fleetops.common.ApiResponse;
import com.fleetops.common.PagedResponse;
import com.fleetops.tenant.TenantContext;
import jakarta.validation.Valid;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/assignments")
public class AssignmentController {
    private final AssignmentService assignmentService;
    public AssignmentController(AssignmentService assignmentService) { this.assignmentService = assignmentService; }

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<VehicleAssignment>>> getAssignments(Pageable pageable) {
        UUID tenantId = TenantContext.getTenantId();
        return ResponseEntity.ok(ApiResponse.ok(PagedResponse.of(assignmentService.getAssignmentsByTenant(tenantId, pageable))));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<VehicleAssignment>> createAssignment(@Valid @RequestBody VehicleAssignment assignment) {
        return new ResponseEntity<>(ApiResponse.created("Assignment created", assignmentService.createAssignment(assignment)), HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<VehicleAssignment>> getAssignment(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.ok(assignmentService.getAssignmentById(id)));
    }

    @PostMapping("/{id}/end")
    public ResponseEntity<ApiResponse<VehicleAssignment>> endAssignment(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.ok("Assignment completed", assignmentService.endAssignment(id)));
    }
}
`);

console.log('Assignments module generated.');
