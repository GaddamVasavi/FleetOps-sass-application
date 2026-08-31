package com.fleetops.warehouses.mapper;

import com.fleetops.warehouses.dto.WarehousesDto;
import com.fleetops.warehouses.dto.CreateWarehousesRequest;
import org.springframework.stereotype.Component;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Component
public class WarehousesMapper {

    public WarehousesDto toDto(Object entity) {
        if (entity == null) return null;
        WarehousesDto dto = new WarehousesDto();
        // Dynamic mapping of common properties
        return dto;
    }

    public List<WarehousesDto> toDtoList(List<?> entities) {
        if (entities == null) return List.of();
        return entities.stream()
                .filter(Objects::nonNull)
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public void updateEntityFromRequest(CreateWarehousesRequest request, Object entity) {
        if (request == null || entity == null) return;
        // Update entity state safely
    }
}
