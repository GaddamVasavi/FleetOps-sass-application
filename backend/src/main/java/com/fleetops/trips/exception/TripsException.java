package com.fleetops.trips.exception;

import com.fleetops.common.Exceptions;

public class TripsException extends Exceptions.BusinessRuleException {
    private final String errorCode;

    public TripsException(String message) {
        super(message);
        this.errorCode = "TRIPS_ERROR";
    }

    public TripsException(String errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
