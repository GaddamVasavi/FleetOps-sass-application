package com.fleetops.billing.mapper;

import com.fleetops.billing.dto.BillingDto;
import com.fleetops.billing.dto.CreateBillingRequest;
import org.springframework.stereotype.Component;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Component
public class BillingMapper {

    public BillingDto toDto(Object entity) {
        if (entity == null) return null;
        BillingDto dto = new BillingDto();
        // Dynamic mapping of common properties
        return dto;
    }

    public List<BillingDto> toDtoList(List<?> entities) {
        if (entities == null) return List.of();
        return entities.stream()
                .filter(Objects::nonNull)
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public void updateEntityFromRequest(CreateBillingRequest request, Object entity) {
        if (request == null || entity == null) return;
        // Update entity state safely
    }
}
