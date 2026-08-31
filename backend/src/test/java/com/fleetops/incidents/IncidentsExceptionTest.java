package com.fleetops.incidents;

import com.fleetops.incidents.exception.IncidentsException;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class IncidentsExceptionTest {

    @Test
    void testIncidentsExceptionInstantiation() {
        IncidentsException ex = new IncidentsException("CUSTOM_CODE", "Operation failed for incidents");
        assertEquals("CUSTOM_CODE", ex.getErrorCode());
        assertEquals("Operation failed for incidents", ex.getMessage());
    }
}
