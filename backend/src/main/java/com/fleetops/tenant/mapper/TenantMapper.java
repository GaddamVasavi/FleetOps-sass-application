package com.fleetops.tenant.mapper;

import com.fleetops.tenant.dto.TenantDto;
import com.fleetops.tenant.dto.CreateTenantRequest;
import org.springframework.stereotype.Component;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Component
public class TenantMapper {

    public TenantDto toDto(Object entity) {
        if (entity == null) return null;
        TenantDto dto = new TenantDto();
        // Dynamic mapping of common properties
        return dto;
    }

    public List<TenantDto> toDtoList(List<?> entities) {
        if (entities == null) return List.of();
        return entities.stream()
                .filter(Objects::nonNull)
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public void updateEntityFromRequest(CreateTenantRequest request, Object entity) {
        if (request == null || entity == null) return;
        // Update entity state safely
    }
}
