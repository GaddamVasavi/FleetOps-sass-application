package com.fleetops.trips;

import com.fleetops.trips.exception.TripsException;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class TripsExceptionTest {

    @Test
    void testTripsExceptionInstantiation() {
        TripsException ex = new TripsException("CUSTOM_CODE", "Operation failed for trips");
        assertEquals("CUSTOM_CODE", ex.getErrorCode());
        assertEquals("Operation failed for trips", ex.getMessage());
    }
}
