package com.fleetops.support;

import com.fleetops.support.exception.SupportException;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class SupportExceptionTest {

    @Test
    void testSupportExceptionInstantiation() {
        SupportException ex = new SupportException("CUSTOM_CODE", "Operation failed for support");
        assertEquals("CUSTOM_CODE", ex.getErrorCode());
        assertEquals("Operation failed for support", ex.getMessage());
    }
}
