package com.fleetops.documents;

import com.fleetops.documents.exception.DocumentsException;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class DocumentsExceptionTest {

    @Test
    void testDocumentsExceptionInstantiation() {
        DocumentsException ex = new DocumentsException("CUSTOM_CODE", "Operation failed for documents");
        assertEquals("CUSTOM_CODE", ex.getErrorCode());
        assertEquals("Operation failed for documents", ex.getMessage());
    }
}
