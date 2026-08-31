package com.fleetops.drivers;

import com.fleetops.drivers.exception.DriversException;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class DriversExceptionTest {

    @Test
    void testDriversExceptionInstantiation() {
        DriversException ex = new DriversException("CUSTOM_CODE", "Operation failed for drivers");
        assertEquals("CUSTOM_CODE", ex.getErrorCode());
        assertEquals("Operation failed for drivers", ex.getMessage());
    }
}
