package com.fleetops.orders;

import com.fleetops.orders.exception.OrdersException;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class OrdersExceptionTest {

    @Test
    void testOrdersExceptionInstantiation() {
        OrdersException ex = new OrdersException("CUSTOM_CODE", "Operation failed for orders");
        assertEquals("CUSTOM_CODE", ex.getErrorCode());
        assertEquals("Operation failed for orders", ex.getMessage());
    }
}
