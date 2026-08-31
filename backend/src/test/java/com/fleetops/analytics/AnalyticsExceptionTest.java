package com.fleetops.analytics;

import com.fleetops.analytics.exception.AnalyticsException;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class AnalyticsExceptionTest {

    @Test
    void testAnalyticsExceptionInstantiation() {
        AnalyticsException ex = new AnalyticsException("CUSTOM_CODE", "Operation failed for analytics");
        assertEquals("CUSTOM_CODE", ex.getErrorCode());
        assertEquals("Operation failed for analytics", ex.getMessage());
    }
}
