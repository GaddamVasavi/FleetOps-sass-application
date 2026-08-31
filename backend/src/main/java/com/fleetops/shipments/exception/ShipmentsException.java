package com.fleetops.shipments.exception;

import com.fleetops.common.Exceptions;

public class ShipmentsException extends Exceptions.BusinessRuleException {
    private final String errorCode;

    public ShipmentsException(String message) {
        super(message);
        this.errorCode = "SHIPMENTS_ERROR";
    }

    public ShipmentsException(String errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
