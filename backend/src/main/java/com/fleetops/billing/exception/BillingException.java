package com.fleetops.billing.exception;

import com.fleetops.common.Exceptions;

public class BillingException extends Exceptions.BusinessRuleException {
    private final String errorCode;

    public BillingException(String message) {
        super(message);
        this.errorCode = "BILLING_ERROR";
    }

    public BillingException(String errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
