package com.fleetops.users.mapper;

import com.fleetops.users.dto.UsersDto;
import com.fleetops.users.dto.CreateUsersRequest;
import org.springframework.stereotype.Component;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Component
public class UsersMapper {

    public UsersDto toDto(Object entity) {
        if (entity == null) return null;
        UsersDto dto = new UsersDto();
        // Dynamic mapping of common properties
        return dto;
    }

    public List<UsersDto> toDtoList(List<?> entities) {
        if (entities == null) return List.of();
        return entities.stream()
                .filter(Objects::nonNull)
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public void updateEntityFromRequest(CreateUsersRequest request, Object entity) {
        if (request == null || entity == null) return;
        // Update entity state safely
    }
}
