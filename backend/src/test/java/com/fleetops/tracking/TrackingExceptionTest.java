package com.fleetops.tracking;

import com.fleetops.tracking.exception.TrackingException;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class TrackingExceptionTest {

    @Test
    void testTrackingExceptionInstantiation() {
        TrackingException ex = new TrackingException("CUSTOM_CODE", "Operation failed for tracking");
        assertEquals("CUSTOM_CODE", ex.getErrorCode());
        assertEquals("Operation failed for tracking", ex.getMessage());
    }
}
