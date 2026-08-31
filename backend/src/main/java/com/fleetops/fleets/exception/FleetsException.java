package com.fleetops.fleets.exception;

import com.fleetops.common.Exceptions;

public class FleetsException extends Exceptions.BusinessRuleException {
    private final String errorCode;

    public FleetsException(String message) {
        super(message);
        this.errorCode = "FLEETS_ERROR";
    }

    public FleetsException(String errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
