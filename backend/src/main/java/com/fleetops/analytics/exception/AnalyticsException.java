package com.fleetops.analytics.exception;

import com.fleetops.common.Exceptions;

public class AnalyticsException extends Exceptions.BusinessRuleException {
    private final String errorCode;

    public AnalyticsException(String message) {
        super(message);
        this.errorCode = "ANALYTICS_ERROR";
    }

    public AnalyticsException(String errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
