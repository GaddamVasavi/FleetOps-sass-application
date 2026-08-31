package com.fleetops.compliance.exception;

import com.fleetops.common.Exceptions;

public class ComplianceException extends Exceptions.BusinessRuleException {
    private final String errorCode;

    public ComplianceException(String message) {
        super(message);
        this.errorCode = "COMPLIANCE_ERROR";
    }

    public ComplianceException(String errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
