package com.fleetops.notifications.exception;

import com.fleetops.common.Exceptions;

public class NotificationsException extends Exceptions.BusinessRuleException {
    private final String errorCode;

    public NotificationsException(String message) {
        super(message);
        this.errorCode = "NOTIFICATIONS_ERROR";
    }

    public NotificationsException(String errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
