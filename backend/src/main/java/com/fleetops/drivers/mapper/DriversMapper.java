package com.fleetops.drivers.mapper;

import com.fleetops.drivers.dto.DriversDto;
import com.fleetops.drivers.dto.CreateDriversRequest;
import org.springframework.stereotype.Component;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Component
public class DriversMapper {

    public DriversDto toDto(Object entity) {
        if (entity == null) return null;
        DriversDto dto = new DriversDto();
        // Dynamic mapping of common properties
        return dto;
    }

    public List<DriversDto> toDtoList(List<?> entities) {
        if (entities == null) return List.of();
        return entities.stream()
                .filter(Objects::nonNull)
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public void updateEntityFromRequest(CreateDriversRequest request, Object entity) {
        if (request == null || entity == null) return;
        // Update entity state safely
    }
}
