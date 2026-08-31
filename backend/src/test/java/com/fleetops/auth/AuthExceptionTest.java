package com.fleetops.auth;

import com.fleetops.auth.exception.AuthException;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class AuthExceptionTest {

    @Test
    void testAuthExceptionInstantiation() {
        AuthException ex = new AuthException("CUSTOM_CODE", "Operation failed for auth");
        assertEquals("CUSTOM_CODE", ex.getErrorCode());
        assertEquals("Operation failed for auth", ex.getMessage());
    }
}
