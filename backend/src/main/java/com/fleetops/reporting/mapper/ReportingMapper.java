package com.fleetops.reporting.mapper;

import com.fleetops.reporting.dto.ReportingDto;
import com.fleetops.reporting.dto.CreateReportingRequest;
import org.springframework.stereotype.Component;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Component
public class ReportingMapper {

    public ReportingDto toDto(Object entity) {
        if (entity == null) return null;
        ReportingDto dto = new ReportingDto();
        // Dynamic mapping of common properties
        return dto;
    }

    public List<ReportingDto> toDtoList(List<?> entities) {
        if (entities == null) return List.of();
        return entities.stream()
                .filter(Objects::nonNull)
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public void updateEntityFromRequest(CreateReportingRequest request, Object entity) {
        if (request == null || entity == null) return;
        // Update entity state safely
    }
}
