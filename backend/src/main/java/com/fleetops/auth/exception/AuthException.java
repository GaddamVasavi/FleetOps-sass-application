package com.fleetops.auth.exception;

import com.fleetops.common.Exceptions;

public class AuthException extends Exceptions.BusinessRuleException {
    private final String errorCode;

    public AuthException(String message) {
        super(message);
        this.errorCode = "AUTH_ERROR";
    }

    public AuthException(String errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
