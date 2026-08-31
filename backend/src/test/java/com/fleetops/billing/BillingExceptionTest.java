package com.fleetops.billing;

import com.fleetops.billing.exception.BillingException;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class BillingExceptionTest {

    @Test
    void testBillingExceptionInstantiation() {
        BillingException ex = new BillingException("CUSTOM_CODE", "Operation failed for billing");
        assertEquals("CUSTOM_CODE", ex.getErrorCode());
        assertEquals("Operation failed for billing", ex.getMessage());
    }
}
