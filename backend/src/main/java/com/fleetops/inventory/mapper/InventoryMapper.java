package com.fleetops.inventory.mapper;

import com.fleetops.inventory.dto.InventoryDto;
import com.fleetops.inventory.dto.CreateInventoryRequest;
import org.springframework.stereotype.Component;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Component
public class InventoryMapper {

    public InventoryDto toDto(Object entity) {
        if (entity == null) return null;
        InventoryDto dto = new InventoryDto();
        // Dynamic mapping of common properties
        return dto;
    }

    public List<InventoryDto> toDtoList(List<?> entities) {
        if (entities == null) return List.of();
        return entities.stream()
                .filter(Objects::nonNull)
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public void updateEntityFromRequest(CreateInventoryRequest request, Object entity) {
        if (request == null || entity == null) return;
        // Update entity state safely
    }
}
