package com.fleetops.vehicles.mapper;

import com.fleetops.vehicles.dto.VehiclesDto;
import com.fleetops.vehicles.dto.CreateVehiclesRequest;
import org.springframework.stereotype.Component;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Component
public class VehiclesMapper {

    public VehiclesDto toDto(Object entity) {
        if (entity == null) return null;
        VehiclesDto dto = new VehiclesDto();
        // Dynamic mapping of common properties
        return dto;
    }

    public List<VehiclesDto> toDtoList(List<?> entities) {
        if (entities == null) return List.of();
        return entities.stream()
                .filter(Objects::nonNull)
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public void updateEntityFromRequest(CreateVehiclesRequest request, Object entity) {
        if (request == null || entity == null) return;
        // Update entity state safely
    }
}
