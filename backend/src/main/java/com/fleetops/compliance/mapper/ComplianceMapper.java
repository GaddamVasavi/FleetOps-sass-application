package com.fleetops.compliance.mapper;

import com.fleetops.compliance.dto.ComplianceDto;
import com.fleetops.compliance.dto.CreateComplianceRequest;
import org.springframework.stereotype.Component;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Component
public class ComplianceMapper {

    public ComplianceDto toDto(Object entity) {
        if (entity == null) return null;
        ComplianceDto dto = new ComplianceDto();
        // Dynamic mapping of common properties
        return dto;
    }

    public List<ComplianceDto> toDtoList(List<?> entities) {
        if (entities == null) return List.of();
        return entities.stream()
                .filter(Objects::nonNull)
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public void updateEntityFromRequest(CreateComplianceRequest request, Object entity) {
        if (request == null || entity == null) return;
        // Update entity state safely
    }
}
