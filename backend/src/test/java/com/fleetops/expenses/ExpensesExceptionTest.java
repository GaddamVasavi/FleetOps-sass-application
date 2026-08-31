package com.fleetops.expenses;

import com.fleetops.expenses.exception.ExpensesException;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class ExpensesExceptionTest {

    @Test
    void testExpensesExceptionInstantiation() {
        ExpensesException ex = new ExpensesException("CUSTOM_CODE", "Operation failed for expenses");
        assertEquals("CUSTOM_CODE", ex.getErrorCode());
        assertEquals("Operation failed for expenses", ex.getMessage());
    }
}
