package com.fleetops.vehicles;

import com.fleetops.vehicles.exception.VehiclesException;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class VehiclesExceptionTest {

    @Test
    void testVehiclesExceptionInstantiation() {
        VehiclesException ex = new VehiclesException("CUSTOM_CODE", "Operation failed for vehicles");
        assertEquals("CUSTOM_CODE", ex.getErrorCode());
        assertEquals("Operation failed for vehicles", ex.getMessage());
    }
}
