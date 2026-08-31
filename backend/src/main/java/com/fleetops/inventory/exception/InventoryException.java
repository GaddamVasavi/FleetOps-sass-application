package com.fleetops.inventory.exception;

import com.fleetops.common.Exceptions;

public class InventoryException extends Exceptions.BusinessRuleException {
    private final String errorCode;

    public InventoryException(String message) {
        super(message);
        this.errorCode = "INVENTORY_ERROR";
    }

    public InventoryException(String errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
