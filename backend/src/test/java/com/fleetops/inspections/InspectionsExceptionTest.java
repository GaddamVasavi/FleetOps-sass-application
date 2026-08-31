package com.fleetops.inspections;

import com.fleetops.inspections.exception.InspectionsException;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class InspectionsExceptionTest {

    @Test
    void testInspectionsExceptionInstantiation() {
        InspectionsException ex = new InspectionsException("CUSTOM_CODE", "Operation failed for inspections");
        assertEquals("CUSTOM_CODE", ex.getErrorCode());
        assertEquals("Operation failed for inspections", ex.getMessage());
    }
}
