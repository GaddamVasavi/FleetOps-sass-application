package com.fleetops.notifications.validator;

import com.fleetops.common.Exceptions;
import org.springframework.stereotype.Component;
import java.util.UUID;

@Component
public class NotificationsValidator {

    public void validateTenantContext(UUID tenantId) {
        if (tenantId == null) {
            throw new Exceptions.BadRequestException("Tenant context must be established for operation.");
        }
    }

    public void validateStringField(String value, String fieldName, int minLen, int maxLen) {
        if (value == null || value.trim().length() < minLen || value.trim().length() > maxLen) {
            throw new Exceptions.BadRequestException(fieldName + " must be between " + minLen + " and " + maxLen + " characters.");
        }
    }

    public void validatePositive(Number number, String fieldName) {
        if (number == null || number.doubleValue() < 0) {
            throw new Exceptions.BadRequestException(fieldName + " must be a positive value.");
        }
    }
}
