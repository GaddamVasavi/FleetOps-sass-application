package com.fleetops.tenant.exception;

import com.fleetops.common.Exceptions;

public class TenantException extends Exceptions.BusinessRuleException {
    private final String errorCode;

    public TenantException(String message) {
        super(message);
        this.errorCode = "TENANT_ERROR";
    }

    public TenantException(String errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
