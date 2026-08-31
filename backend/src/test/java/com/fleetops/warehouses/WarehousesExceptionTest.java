package com.fleetops.warehouses;

import com.fleetops.warehouses.exception.WarehousesException;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class WarehousesExceptionTest {

    @Test
    void testWarehousesExceptionInstantiation() {
        WarehousesException ex = new WarehousesException("CUSTOM_CODE", "Operation failed for warehouses");
        assertEquals("CUSTOM_CODE", ex.getErrorCode());
        assertEquals("Operation failed for warehouses", ex.getMessage());
    }
}
