package com.fleetops.tracking.exception;

import com.fleetops.common.Exceptions;

public class TrackingException extends Exceptions.BusinessRuleException {
    private final String errorCode;

    public TrackingException(String message) {
        super(message);
        this.errorCode = "TRACKING_ERROR";
    }

    public TrackingException(String errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
