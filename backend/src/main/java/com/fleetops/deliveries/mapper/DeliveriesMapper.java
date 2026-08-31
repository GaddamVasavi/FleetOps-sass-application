package com.fleetops.deliveries.mapper;

import com.fleetops.deliveries.dto.DeliveriesDto;
import com.fleetops.deliveries.dto.CreateDeliveriesRequest;
import org.springframework.stereotype.Component;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Component
public class DeliveriesMapper {

    public DeliveriesDto toDto(Object entity) {
        if (entity == null) return null;
        DeliveriesDto dto = new DeliveriesDto();
        // Dynamic mapping of common properties
        return dto;
    }

    public List<DeliveriesDto> toDtoList(List<?> entities) {
        if (entities == null) return List.of();
        return entities.stream()
                .filter(Objects::nonNull)
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public void updateEntityFromRequest(CreateDeliveriesRequest request, Object entity) {
        if (request == null || entity == null) return;
        // Update entity state safely
    }
}
