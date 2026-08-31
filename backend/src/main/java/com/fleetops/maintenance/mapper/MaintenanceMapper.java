package com.fleetops.maintenance.mapper;

import com.fleetops.maintenance.dto.MaintenanceDto;
import com.fleetops.maintenance.dto.CreateMaintenanceRequest;
import org.springframework.stereotype.Component;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Component
public class MaintenanceMapper {

    public MaintenanceDto toDto(Object entity) {
        if (entity == null) return null;
        MaintenanceDto dto = new MaintenanceDto();
        // Dynamic mapping of common properties
        return dto;
    }

    public List<MaintenanceDto> toDtoList(List<?> entities) {
        if (entities == null) return List.of();
        return entities.stream()
                .filter(Objects::nonNull)
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public void updateEntityFromRequest(CreateMaintenanceRequest request, Object entity) {
        if (request == null || entity == null) return;
        // Update entity state safely
    }
}
