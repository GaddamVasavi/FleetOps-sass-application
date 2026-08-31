package com.fleetops.admin.exception;

import com.fleetops.common.Exceptions;

public class AdminException extends Exceptions.BusinessRuleException {
    private final String errorCode;

    public AdminException(String message) {
        super(message);
        this.errorCode = "ADMIN_ERROR";
    }

    public AdminException(String errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
