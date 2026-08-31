package com.fleetops.audit.exception;

import com.fleetops.common.Exceptions;

public class AuditException extends Exceptions.BusinessRuleException {
    private final String errorCode;

    public AuditException(String message) {
        super(message);
        this.errorCode = "AUDIT_ERROR";
    }

    public AuditException(String errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
