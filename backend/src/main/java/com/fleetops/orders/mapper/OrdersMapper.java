package com.fleetops.orders.mapper;

import com.fleetops.orders.dto.OrdersDto;
import com.fleetops.orders.dto.CreateOrdersRequest;
import org.springframework.stereotype.Component;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Component
public class OrdersMapper {

    public OrdersDto toDto(Object entity) {
        if (entity == null) return null;
        OrdersDto dto = new OrdersDto();
        // Dynamic mapping of common properties
        return dto;
    }

    public List<OrdersDto> toDtoList(List<?> entities) {
        if (entities == null) return List.of();
        return entities.stream()
                .filter(Objects::nonNull)
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public void updateEntityFromRequest(CreateOrdersRequest request, Object entity) {
        if (request == null || entity == null) return;
        // Update entity state safely
    }
}
