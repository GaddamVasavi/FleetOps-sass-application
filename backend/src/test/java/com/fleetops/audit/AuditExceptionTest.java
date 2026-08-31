package com.fleetops.audit;

import com.fleetops.audit.exception.AuditException;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class AuditExceptionTest {

    @Test
    void testAuditExceptionInstantiation() {
        AuditException ex = new AuditException("CUSTOM_CODE", "Operation failed for audit");
        assertEquals("CUSTOM_CODE", ex.getErrorCode());
        assertEquals("Operation failed for audit", ex.getMessage());
    }
}
