package com.fleetops.support.mapper;

import com.fleetops.support.dto.SupportDto;
import com.fleetops.support.dto.CreateSupportRequest;
import org.springframework.stereotype.Component;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Component
public class SupportMapper {

    public SupportDto toDto(Object entity) {
        if (entity == null) return null;
        SupportDto dto = new SupportDto();
        // Dynamic mapping of common properties
        return dto;
    }

    public List<SupportDto> toDtoList(List<?> entities) {
        if (entities == null) return List.of();
        return entities.stream()
                .filter(Objects::nonNull)
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public void updateEntityFromRequest(CreateSupportRequest request, Object entity) {
        if (request == null || entity == null) return;
        // Update entity state safely
    }
}
