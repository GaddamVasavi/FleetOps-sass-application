package com.fleetops.users.exception;

import com.fleetops.common.Exceptions;

public class UsersException extends Exceptions.BusinessRuleException {
    private final String errorCode;

    public UsersException(String message) {
        super(message);
        this.errorCode = "USERS_ERROR";
    }

    public UsersException(String errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
