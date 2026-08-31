package com.fleetops.admin;

import com.fleetops.admin.exception.AdminException;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class AdminExceptionTest {

    @Test
    void testAdminExceptionInstantiation() {
        AdminException ex = new AdminException("CUSTOM_CODE", "Operation failed for admin");
        assertEquals("CUSTOM_CODE", ex.getErrorCode());
        assertEquals("Operation failed for admin", ex.getMessage());
    }
}
