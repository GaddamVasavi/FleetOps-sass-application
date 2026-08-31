package com.fleetops.assignments;

import com.fleetops.common.Exceptions;
import com.fleetops.drivers.DriverProfile;
import com.fleetops.drivers.DriverService;
import com.fleetops.drivers.DriverStatus;
import com.fleetops.vehicles.Vehicle;
import com.fleetops.vehicles.VehicleService;
import com.fleetops.vehicles.VehicleStatus;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.Instant;
import java.util.Collections;
import java.util.List;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AssignmentServiceTest {

    @Mock private AssignmentRepository assignmentRepository;
    @Mock private VehicleService vehicleService;
    @Mock private DriverService driverService;

    @InjectMocks
    private AssignmentServiceImpl assignmentService;

    private UUID tenantId;
    private UUID vehicleId;
    private UUID driverId;
    private VehicleAssignment assignment;
    private Vehicle vehicle;
    private DriverProfile driver;

    @BeforeEach
    void setUp() {
        tenantId = UUID.randomUUID();
        vehicleId = UUID.randomUUID();
        driverId = UUID.randomUUID();

        assignment = new VehicleAssignment();
        assignment.setId(UUID.randomUUID());
        assignment.setTenantId(tenantId);
        assignment.setVehicleId(vehicleId);
        assignment.setDriverId(driverId);
        assignment.setStartTime(Instant.now());

        vehicle = new Vehicle();
        vehicle.setId(vehicleId);
        vehicle.setStatus(VehicleStatus.AVAILABLE);

        driver = new DriverProfile();
        driver.setId(driverId);
        driver.setStatus(DriverStatus.AVAILABLE);
    }

    @Test
    void testCreateAssignment_Success() {
        when(assignmentRepository.findConflictingAssignments(any(), any(), any(), any()))
                .thenReturn(Collections.emptyList());
        when(vehicleService.getVehicleById(vehicleId)).thenReturn(vehicle);
        when(driverService.getDriverById(driverId)).thenReturn(driver);
        when(assignmentRepository.save(any(VehicleAssignment.class))).thenReturn(assignment);

        VehicleAssignment result = assignmentService.createAssignment(assignment);
        assertNotNull(result);
        assertEquals(AssignmentStatus.ACTIVE, result.getStatus());
        verify(vehicleService).updateVehicle(eq(vehicleId), any(Vehicle.class));
        verify(driverService).updateDriver(eq(driverId), any(DriverProfile.class));
    }

    @Test
    void testCreateAssignment_Conflict_ThrowsException() {
        when(assignmentRepository.findConflictingAssignments(any(), any(), any(), any()))
                .thenReturn(List.of(new VehicleAssignment()));

        assertThrows(Exceptions.ConflictException.class, () -> assignmentService.createAssignment(assignment));
        verify(assignmentRepository, never()).save(any(VehicleAssignment.class));
    }
}
