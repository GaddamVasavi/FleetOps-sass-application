package com.fleetops.users;

import com.fleetops.users.exception.UsersException;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class UsersExceptionTest {

    @Test
    void testUsersExceptionInstantiation() {
        UsersException ex = new UsersException("CUSTOM_CODE", "Operation failed for users");
        assertEquals("CUSTOM_CODE", ex.getErrorCode());
        assertEquals("Operation failed for users", ex.getMessage());
    }
}
