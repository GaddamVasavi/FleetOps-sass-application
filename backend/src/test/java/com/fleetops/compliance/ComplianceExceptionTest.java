package com.fleetops.compliance;

import com.fleetops.compliance.exception.ComplianceException;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class ComplianceExceptionTest {

    @Test
    void testComplianceExceptionInstantiation() {
        ComplianceException ex = new ComplianceException("CUSTOM_CODE", "Operation failed for compliance");
        assertEquals("CUSTOM_CODE", ex.getErrorCode());
        assertEquals("Operation failed for compliance", ex.getMessage());
    }
}
