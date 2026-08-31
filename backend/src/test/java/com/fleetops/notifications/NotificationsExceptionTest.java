package com.fleetops.notifications;

import com.fleetops.notifications.exception.NotificationsException;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class NotificationsExceptionTest {

    @Test
    void testNotificationsExceptionInstantiation() {
        NotificationsException ex = new NotificationsException("CUSTOM_CODE", "Operation failed for notifications");
        assertEquals("CUSTOM_CODE", ex.getErrorCode());
        assertEquals("Operation failed for notifications", ex.getMessage());
    }
}
