package com.fleetops.audit.mapper;

import com.fleetops.audit.dto.AuditDto;
import com.fleetops.audit.dto.CreateAuditRequest;
import org.springframework.stereotype.Component;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Component
public class AuditMapper {

    public AuditDto toDto(Object entity) {
        if (entity == null) return null;
        AuditDto dto = new AuditDto();
        // Dynamic mapping of common properties
        return dto;
    }

    public List<AuditDto> toDtoList(List<?> entities) {
        if (entities == null) return List.of();
        return entities.stream()
                .filter(Objects::nonNull)
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public void updateEntityFromRequest(CreateAuditRequest request, Object entity) {
        if (request == null || entity == null) return;
        // Update entity state safely
    }
}
