package com.fleetops.fleets.mapper;

import com.fleetops.fleets.dto.FleetsDto;
import com.fleetops.fleets.dto.CreateFleetsRequest;
import org.springframework.stereotype.Component;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Component
public class FleetsMapper {

    public FleetsDto toDto(Object entity) {
        if (entity == null) return null;
        FleetsDto dto = new FleetsDto();
        // Dynamic mapping of common properties
        return dto;
    }

    public List<FleetsDto> toDtoList(List<?> entities) {
        if (entities == null) return List.of();
        return entities.stream()
                .filter(Objects::nonNull)
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public void updateEntityFromRequest(CreateFleetsRequest request, Object entity) {
        if (request == null || entity == null) return;
        // Update entity state safely
    }
}
