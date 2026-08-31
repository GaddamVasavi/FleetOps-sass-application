package com.fleetops.expenses.exception;

import com.fleetops.common.Exceptions;

public class ExpensesException extends Exceptions.BusinessRuleException {
    private final String errorCode;

    public ExpensesException(String message) {
        super(message);
        this.errorCode = "EXPENSES_ERROR";
    }

    public ExpensesException(String errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
