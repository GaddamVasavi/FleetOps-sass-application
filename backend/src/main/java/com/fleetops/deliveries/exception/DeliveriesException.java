package com.fleetops.deliveries.exception;

import com.fleetops.common.Exceptions;

public class DeliveriesException extends Exceptions.BusinessRuleException {
    private final String errorCode;

    public DeliveriesException(String message) {
        super(message);
        this.errorCode = "DELIVERIES_ERROR";
    }

    public DeliveriesException(String errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
