package com.fleetops.documents.exception;

import com.fleetops.common.Exceptions;

public class DocumentsException extends Exceptions.BusinessRuleException {
    private final String errorCode;

    public DocumentsException(String message) {
        super(message);
        this.errorCode = "DOCUMENTS_ERROR";
    }

    public DocumentsException(String errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
