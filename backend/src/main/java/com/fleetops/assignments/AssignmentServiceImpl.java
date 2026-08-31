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
