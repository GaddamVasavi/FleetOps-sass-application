package com.fleetops.orders.exception;

import com.fleetops.common.Exceptions;

public class OrdersException extends Exceptions.BusinessRuleException {
    private final String errorCode;

    public OrdersException(String message) {
        super(message);
        this.errorCode = "ORDERS_ERROR";
    }

    public OrdersException(String errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
