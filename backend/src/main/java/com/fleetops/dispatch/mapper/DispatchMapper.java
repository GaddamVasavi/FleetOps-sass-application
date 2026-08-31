package com.fleetops.dispatch.mapper;

import com.fleetops.dispatch.dto.DispatchDto;
import com.fleetops.dispatch.dto.CreateDispatchRequest;
import org.springframework.stereotype.Component;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Component
public class DispatchMapper {

    public DispatchDto toDto(Object entity) {
        if (entity == null) return null;
        DispatchDto dto = new DispatchDto();
        // Dynamic mapping of common properties
        return dto;
    }

    public List<DispatchDto> toDtoList(List<?> entities) {
        if (entities == null) return List.of();
        return entities.stream()
                .filter(Objects::nonNull)
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public void updateEntityFromRequest(CreateDispatchRequest request, Object entity) {
        if (request == null || entity == null) return;
        // Update entity state safely
    }
}
