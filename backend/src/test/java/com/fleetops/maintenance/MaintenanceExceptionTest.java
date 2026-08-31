package com.fleetops.maintenance;

import com.fleetops.maintenance.exception.MaintenanceException;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class MaintenanceExceptionTest {

    @Test
    void testMaintenanceExceptionInstantiation() {
        MaintenanceException ex = new MaintenanceException("CUSTOM_CODE", "Operation failed for maintenance");
        assertEquals("CUSTOM_CODE", ex.getErrorCode());
        assertEquals("Operation failed for maintenance", ex.getMessage());
    }
}
