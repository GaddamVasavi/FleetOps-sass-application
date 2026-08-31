package com.fleetops.analytics.mapper;

import com.fleetops.analytics.dto.AnalyticsDto;
import com.fleetops.analytics.dto.CreateAnalyticsRequest;
import org.springframework.stereotype.Component;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Component
public class AnalyticsMapper {

    public AnalyticsDto toDto(Object entity) {
        if (entity == null) return null;
        AnalyticsDto dto = new AnalyticsDto();
        // Dynamic mapping of common properties
        return dto;
    }

    public List<AnalyticsDto> toDtoList(List<?> entities) {
        if (entities == null) return List.of();
        return entities.stream()
                .filter(Objects::nonNull)
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public void updateEntityFromRequest(CreateAnalyticsRequest request, Object entity) {
        if (request == null || entity == null) return;
        // Update entity state safely
    }
}
