package com.fleetops.fuel.exception;

import com.fleetops.common.Exceptions;

public class FuelException extends Exceptions.BusinessRuleException {
    private final String errorCode;

    public FuelException(String message) {
        super(message);
        this.errorCode = "FUEL_ERROR";
    }

    public FuelException(String errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
