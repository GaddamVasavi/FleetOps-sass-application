package com.fleetops.assignments.exception;

import com.fleetops.common.Exceptions;

public class AssignmentsException extends Exceptions.BusinessRuleException {
    private final String errorCode;

    public AssignmentsException(String message) {
        super(message);
        this.errorCode = "ASSIGNMENTS_ERROR";
    }

    public AssignmentsException(String errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
