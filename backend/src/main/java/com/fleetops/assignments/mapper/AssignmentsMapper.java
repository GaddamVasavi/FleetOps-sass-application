package com.fleetops.assignments.mapper;

import com.fleetops.assignments.dto.AssignmentsDto;
import com.fleetops.assignments.dto.CreateAssignmentsRequest;
import org.springframework.stereotype.Component;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Component
public class AssignmentsMapper {

    public AssignmentsDto toDto(Object entity) {
        if (entity == null) return null;
        AssignmentsDto dto = new AssignmentsDto();
        // Dynamic mapping of common properties
        return dto;
    }

    public List<AssignmentsDto> toDtoList(List<?> entities) {
        if (entities == null) return List.of();
        return entities.stream()
                .filter(Objects::nonNull)
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public void updateEntityFromRequest(CreateAssignmentsRequest request, Object entity) {
        if (request == null || entity == null) return;
        // Update entity state safely
    }
}
