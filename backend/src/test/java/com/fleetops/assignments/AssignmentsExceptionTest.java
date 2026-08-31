package com.fleetops.assignments;

import com.fleetops.assignments.exception.AssignmentsException;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class AssignmentsExceptionTest {

    @Test
    void testAssignmentsExceptionInstantiation() {
        AssignmentsException ex = new AssignmentsException("CUSTOM_CODE", "Operation failed for assignments");
        assertEquals("CUSTOM_CODE", ex.getErrorCode());
        assertEquals("Operation failed for assignments", ex.getMessage());
    }
}
