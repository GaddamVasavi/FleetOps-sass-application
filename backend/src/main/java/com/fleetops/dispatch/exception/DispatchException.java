package com.fleetops.dispatch.exception;

import com.fleetops.common.Exceptions;

public class DispatchException extends Exceptions.BusinessRuleException {
    private final String errorCode;

    public DispatchException(String message) {
        super(message);
        this.errorCode = "DISPATCH_ERROR";
    }

    public DispatchException(String errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
