package com.fleetops.deliveries;

import com.fleetops.deliveries.exception.DeliveriesException;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class DeliveriesExceptionTest {

    @Test
    void testDeliveriesExceptionInstantiation() {
        DeliveriesException ex = new DeliveriesException("CUSTOM_CODE", "Operation failed for deliveries");
        assertEquals("CUSTOM_CODE", ex.getErrorCode());
        assertEquals("Operation failed for deliveries", ex.getMessage());
    }
}
