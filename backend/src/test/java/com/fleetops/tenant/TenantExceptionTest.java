package com.fleetops.tenant;

import com.fleetops.tenant.exception.TenantException;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class TenantExceptionTest {

    @Test
    void testTenantExceptionInstantiation() {
        TenantException ex = new TenantException("CUSTOM_CODE", "Operation failed for tenant");
        assertEquals("CUSTOM_CODE", ex.getErrorCode());
        assertEquals("Operation failed for tenant", ex.getMessage());
    }
}
