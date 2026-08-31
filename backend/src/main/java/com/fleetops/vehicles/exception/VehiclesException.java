package com.fleetops.vehicles.exception;

import com.fleetops.common.Exceptions;

public class VehiclesException extends Exceptions.BusinessRuleException {
    private final String errorCode;

    public VehiclesException(String message) {
        super(message);
        this.errorCode = "VEHICLES_ERROR";
    }

    public VehiclesException(String errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
