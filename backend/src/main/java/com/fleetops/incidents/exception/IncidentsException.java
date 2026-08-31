package com.fleetops.incidents.exception;

import com.fleetops.common.Exceptions;

public class IncidentsException extends Exceptions.BusinessRuleException {
    private final String errorCode;

    public IncidentsException(String message) {
        super(message);
        this.errorCode = "INCIDENTS_ERROR";
    }

    public IncidentsException(String errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
