package com.fleetops.support.exception;

import com.fleetops.common.Exceptions;

public class SupportException extends Exceptions.BusinessRuleException {
    private final String errorCode;

    public SupportException(String message) {
        super(message);
        this.errorCode = "SUPPORT_ERROR";
    }

    public SupportException(String errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
