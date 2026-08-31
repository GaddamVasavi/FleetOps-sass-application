package com.fleetops.shipments;

import com.fleetops.shipments.exception.ShipmentsException;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class ShipmentsExceptionTest {

    @Test
    void testShipmentsExceptionInstantiation() {
        ShipmentsException ex = new ShipmentsException("CUSTOM_CODE", "Operation failed for shipments");
        assertEquals("CUSTOM_CODE", ex.getErrorCode());
        assertEquals("Operation failed for shipments", ex.getMessage());
    }
}
