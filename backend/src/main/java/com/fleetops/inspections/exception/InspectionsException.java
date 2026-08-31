package com.fleetops.inspections.exception;

import com.fleetops.common.Exceptions;

public class InspectionsException extends Exceptions.BusinessRuleException {
    private final String errorCode;

    public InspectionsException(String message) {
        super(message);
        this.errorCode = "INSPECTIONS_ERROR";
    }

    public InspectionsException(String errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
