const fs = require('fs');
const path = require('path');
function write(p, c) {
  const full = path.resolve(p);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, c.trim() + '\n', 'utf8');
}

write('backend/src/test/java/com/fleetops/assignments/AssignmentServiceTest.java', `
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
`);

write('backend/src/test/java/com/fleetops/routes/RouteOptimizationTest.java', `
package com.fleetops.routes;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.ArrayList;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class RouteOptimizationTest {

    @Mock private RouteRepository routeRepository;

    @InjectMocks
    private RouteServiceImpl routeService;

    @Test
    void testOptimizeRoute_ReordersStopsAndCalculatesDistance() {
        UUID routeId = UUID.randomUUID();
        Route route = new Route();
        route.setId(routeId);
        route.setOriginLatitude(40.7128); // NYC
        route.setOriginLongitude(-74.0060);
        route.setDestinationLatitude(39.9526); // Philly
        route.setDestinationLongitude(-75.1652);

        RouteStop stopFar = new RouteStop();
        stopFar.setLocationName("Far Point");
        stopFar.setLatitude(39.99);
        stopFar.setLongitude(-75.10);
        stopFar.setStopSequence(1);

        RouteStop stopClose = new RouteStop();
        stopClose.setLocationName("Close Point");
        stopClose.setLatitude(40.60);
        stopClose.setLongitude(-74.10);
        stopClose.setStopSequence(2);

        route.setStops(new ArrayList<>(java.util.List.of(stopFar, stopClose)));

        when(routeRepository.findById(routeId)).thenReturn(Optional.of(route));
        when(routeRepository.save(any(Route.class))).thenAnswer(i -> i.getArguments()[0]);

        Route optimized = routeService.optimizeRoute(routeId);

        assertNotNull(optimized);
        assertTrue(optimized.isOptimized());
        assertTrue(optimized.getTotalDistanceKm() > 0);
        // The closer stop should now be sequence 1
        assertEquals("Close Point", optimized.getStops().get(0).getLocationName());
        assertEquals(1, optimized.getStops().get(0).getStopSequence());
    }
}
`);

console.log('M2 Backend tests generated');
