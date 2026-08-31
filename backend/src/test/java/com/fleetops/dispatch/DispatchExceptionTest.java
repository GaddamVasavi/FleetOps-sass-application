package com.fleetops.dispatch;

import com.fleetops.dispatch.exception.DispatchException;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class DispatchExceptionTest {

    @Test
    void testDispatchExceptionInstantiation() {
        DispatchException ex = new DispatchException("CUSTOM_CODE", "Operation failed for dispatch");
        assertEquals("CUSTOM_CODE", ex.getErrorCode());
        assertEquals("Operation failed for dispatch", ex.getMessage());
    }
}
