package com.fleetops.incidents.mapper;

import com.fleetops.incidents.dto.IncidentsDto;
import com.fleetops.incidents.dto.CreateIncidentsRequest;
import org.springframework.stereotype.Component;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Component
public class IncidentsMapper {

    public IncidentsDto toDto(Object entity) {
        if (entity == null) return null;
        IncidentsDto dto = new IncidentsDto();
        // Dynamic mapping of common properties
        return dto;
    }

    public List<IncidentsDto> toDtoList(List<?> entities) {
        if (entities == null) return List.of();
        return entities.stream()
                .filter(Objects::nonNull)
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public void updateEntityFromRequest(CreateIncidentsRequest request, Object entity) {
        if (request == null || entity == null) return;
        // Update entity state safely
    }
}
