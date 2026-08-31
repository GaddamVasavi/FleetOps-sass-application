package com.fleetops.reporting.exception;

import com.fleetops.common.Exceptions;

public class ReportingException extends Exceptions.BusinessRuleException {
    private final String errorCode;

    public ReportingException(String message) {
        super(message);
        this.errorCode = "REPORTING_ERROR";
    }

    public ReportingException(String errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
