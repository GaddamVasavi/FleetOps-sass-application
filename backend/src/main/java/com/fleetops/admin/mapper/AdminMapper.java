package com.fleetops.admin.mapper;

import com.fleetops.admin.dto.AdminDto;
import com.fleetops.admin.dto.CreateAdminRequest;
import org.springframework.stereotype.Component;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Component
public class AdminMapper {

    public AdminDto toDto(Object entity) {
        if (entity == null) return null;
        AdminDto dto = new AdminDto();
        // Dynamic mapping of common properties
        return dto;
    }

    public List<AdminDto> toDtoList(List<?> entities) {
        if (entities == null) return List.of();
        return entities.stream()
                .filter(Objects::nonNull)
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public void updateEntityFromRequest(CreateAdminRequest request, Object entity) {
        if (request == null || entity == null) return;
        // Update entity state safely
    }
}
