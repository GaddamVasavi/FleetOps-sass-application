package com.fleetops.fuel;

import com.fleetops.fuel.exception.FuelException;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class FuelExceptionTest {

    @Test
    void testFuelExceptionInstantiation() {
        FuelException ex = new FuelException("CUSTOM_CODE", "Operation failed for fuel");
        assertEquals("CUSTOM_CODE", ex.getErrorCode());
        assertEquals("Operation failed for fuel", ex.getMessage());
    }
}
