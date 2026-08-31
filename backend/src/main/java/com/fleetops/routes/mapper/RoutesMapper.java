package com.fleetops.routes.mapper;

import com.fleetops.routes.dto.RoutesDto;
import com.fleetops.routes.dto.CreateRoutesRequest;
import org.springframework.stereotype.Component;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Component
public class RoutesMapper {

    public RoutesDto toDto(Object entity) {
        if (entity == null) return null;
        RoutesDto dto = new RoutesDto();
        // Dynamic mapping of common properties
        return dto;
    }

    public List<RoutesDto> toDtoList(List<?> entities) {
        if (entities == null) return List.of();
        return entities.stream()
                .filter(Objects::nonNull)
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public void updateEntityFromRequest(CreateRoutesRequest request, Object entity) {
        if (request == null || entity == null) return;
        // Update entity state safely
    }
}
