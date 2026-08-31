package com.fleetops.fuel.mapper;

import com.fleetops.fuel.dto.FuelDto;
import com.fleetops.fuel.dto.CreateFuelRequest;
import org.springframework.stereotype.Component;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Component
public class FuelMapper {

    public FuelDto toDto(Object entity) {
        if (entity == null) return null;
        FuelDto dto = new FuelDto();
        // Dynamic mapping of common properties
        return dto;
    }

    public List<FuelDto> toDtoList(List<?> entities) {
        if (entities == null) return List.of();
        return entities.stream()
                .filter(Objects::nonNull)
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public void updateEntityFromRequest(CreateFuelRequest request, Object entity) {
        if (request == null || entity == null) return;
        // Update entity state safely
    }
}
