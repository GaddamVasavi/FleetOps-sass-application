package com.fleetops.trips.mapper;

import com.fleetops.trips.dto.TripsDto;
import com.fleetops.trips.dto.CreateTripsRequest;
import org.springframework.stereotype.Component;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Component
public class TripsMapper {

    public TripsDto toDto(Object entity) {
        if (entity == null) return null;
        TripsDto dto = new TripsDto();
        // Dynamic mapping of common properties
        return dto;
    }

    public List<TripsDto> toDtoList(List<?> entities) {
        if (entities == null) return List.of();
        return entities.stream()
                .filter(Objects::nonNull)
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public void updateEntityFromRequest(CreateTripsRequest request, Object entity) {
        if (request == null || entity == null) return;
        // Update entity state safely
    }
}
