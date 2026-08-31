package com.fleetops.routes;

import com.fleetops.routes.exception.RoutesException;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class RoutesExceptionTest {

    @Test
    void testRoutesExceptionInstantiation() {
        RoutesException ex = new RoutesException("CUSTOM_CODE", "Operation failed for routes");
        assertEquals("CUSTOM_CODE", ex.getErrorCode());
        assertEquals("Operation failed for routes", ex.getMessage());
    }
}
