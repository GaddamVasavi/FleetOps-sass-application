package com.fleetops.warehouses.exception;

import com.fleetops.common.Exceptions;

public class WarehousesException extends Exceptions.BusinessRuleException {
    private final String errorCode;

    public WarehousesException(String message) {
        super(message);
        this.errorCode = "WAREHOUSES_ERROR";
    }

    public WarehousesException(String errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
