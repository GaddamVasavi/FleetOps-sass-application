package com.fleetops.drivers.exception;

import com.fleetops.common.Exceptions;

public class DriversException extends Exceptions.BusinessRuleException {
    private final String errorCode;

    public DriversException(String message) {
        super(message);
        this.errorCode = "DRIVERS_ERROR";
    }

    public DriversException(String errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
