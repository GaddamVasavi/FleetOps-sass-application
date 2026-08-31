package com.fleetops.fleets;

import com.fleetops.fleets.exception.FleetsException;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class FleetsExceptionTest {

    @Test
    void testFleetsExceptionInstantiation() {
        FleetsException ex = new FleetsException("CUSTOM_CODE", "Operation failed for fleets");
        assertEquals("CUSTOM_CODE", ex.getErrorCode());
        assertEquals("Operation failed for fleets", ex.getMessage());
    }
}
