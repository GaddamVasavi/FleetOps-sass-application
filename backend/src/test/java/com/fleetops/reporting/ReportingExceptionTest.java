package com.fleetops.reporting;

import com.fleetops.reporting.exception.ReportingException;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class ReportingExceptionTest {

    @Test
    void testReportingExceptionInstantiation() {
        ReportingException ex = new ReportingException("CUSTOM_CODE", "Operation failed for reporting");
        assertEquals("CUSTOM_CODE", ex.getErrorCode());
        assertEquals("Operation failed for reporting", ex.getMessage());
    }
}
