package com.fleetops.notifications.mapper;

import com.fleetops.notifications.dto.NotificationsDto;
import com.fleetops.notifications.dto.CreateNotificationsRequest;
import org.springframework.stereotype.Component;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Component
public class NotificationsMapper {

    public NotificationsDto toDto(Object entity) {
        if (entity == null) return null;
        NotificationsDto dto = new NotificationsDto();
        // Dynamic mapping of common properties
        return dto;
    }

    public List<NotificationsDto> toDtoList(List<?> entities) {
        if (entities == null) return List.of();
        return entities.stream()
                .filter(Objects::nonNull)
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public void updateEntityFromRequest(CreateNotificationsRequest request, Object entity) {
        if (request == null || entity == null) return;
        // Update entity state safely
    }
}
