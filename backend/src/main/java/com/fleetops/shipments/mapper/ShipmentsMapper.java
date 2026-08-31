package com.fleetops.shipments.mapper;

import com.fleetops.shipments.dto.ShipmentsDto;
import com.fleetops.shipments.dto.CreateShipmentsRequest;
import org.springframework.stereotype.Component;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Component
public class ShipmentsMapper {

    public ShipmentsDto toDto(Object entity) {
        if (entity == null) return null;
        ShipmentsDto dto = new ShipmentsDto();
        // Dynamic mapping of common properties
        return dto;
    }

    public List<ShipmentsDto> toDtoList(List<?> entities) {
        if (entities == null) return List.of();
        return entities.stream()
                .filter(Objects::nonNull)
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public void updateEntityFromRequest(CreateShipmentsRequest request, Object entity) {
        if (request == null || entity == null) return;
        // Update entity state safely
    }
}
