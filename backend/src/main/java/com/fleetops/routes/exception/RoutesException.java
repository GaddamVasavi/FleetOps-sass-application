package com.fleetops.routes.exception;

import com.fleetops.common.Exceptions;

public class RoutesException extends Exceptions.BusinessRuleException {
    private final String errorCode;

    public RoutesException(String message) {
        super(message);
        this.errorCode = "ROUTES_ERROR";
    }

    public RoutesException(String errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
