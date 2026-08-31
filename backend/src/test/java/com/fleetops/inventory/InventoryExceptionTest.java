package com.fleetops.inventory;

import com.fleetops.inventory.exception.InventoryException;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class InventoryExceptionTest {

    @Test
    void testInventoryExceptionInstantiation() {
        InventoryException ex = new InventoryException("CUSTOM_CODE", "Operation failed for inventory");
        assertEquals("CUSTOM_CODE", ex.getErrorCode());
        assertEquals("Operation failed for inventory", ex.getMessage());
    }
}
