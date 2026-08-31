package com.fleetops.maintenance.exception;

import com.fleetops.common.Exceptions;

public class MaintenanceException extends Exceptions.BusinessRuleException {
    private final String errorCode;

    public MaintenanceException(String message) {
        super(message);
        this.errorCode = "MAINTENANCE_ERROR";
    }

    public MaintenanceException(String errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
