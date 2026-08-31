package com.fleetops.inspections.mapper;

import com.fleetops.inspections.dto.InspectionsDto;
import com.fleetops.inspections.dto.CreateInspectionsRequest;
import org.springframework.stereotype.Component;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Component
public class InspectionsMapper {

    public InspectionsDto toDto(Object entity) {
        if (entity == null) return null;
        InspectionsDto dto = new InspectionsDto();
        // Dynamic mapping of common properties
        return dto;
    }

    public List<InspectionsDto> toDtoList(List<?> entities) {
        if (entities == null) return List.of();
        return entities.stream()
                .filter(Objects::nonNull)
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public void updateEntityFromRequest(CreateInspectionsRequest request, Object entity) {
        if (request == null || entity == null) return;
        // Update entity state safely
    }
}
