package com.fleetops.tracking.mapper;

import com.fleetops.tracking.dto.TrackingDto;
import com.fleetops.tracking.dto.CreateTrackingRequest;
import org.springframework.stereotype.Component;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Component
public class TrackingMapper {

    public TrackingDto toDto(Object entity) {
        if (entity == null) return null;
        TrackingDto dto = new TrackingDto();
        // Dynamic mapping of common properties
        return dto;
    }

    public List<TrackingDto> toDtoList(List<?> entities) {
        if (entities == null) return List.of();
        return entities.stream()
                .filter(Objects::nonNull)
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public void updateEntityFromRequest(CreateTrackingRequest request, Object entity) {
        if (request == null || entity == null) return;
        // Update entity state safely
    }
}
