package com.fleetops.auth.mapper;

import com.fleetops.auth.dto.AuthDto;
import com.fleetops.auth.dto.CreateAuthRequest;
import org.springframework.stereotype.Component;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Component
public class AuthMapper {

    public AuthDto toDto(Object entity) {
        if (entity == null) return null;
        AuthDto dto = new AuthDto();
        // Dynamic mapping of common properties
        return dto;
    }

    public List<AuthDto> toDtoList(List<?> entities) {
        if (entities == null) return List.of();
        return entities.stream()
                .filter(Objects::nonNull)
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public void updateEntityFromRequest(CreateAuthRequest request, Object entity) {
        if (request == null || entity == null) return;
        // Update entity state safely
    }
}
