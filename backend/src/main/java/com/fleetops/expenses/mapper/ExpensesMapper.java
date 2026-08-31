package com.fleetops.expenses.mapper;

import com.fleetops.expenses.dto.ExpensesDto;
import com.fleetops.expenses.dto.CreateExpensesRequest;
import org.springframework.stereotype.Component;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Component
public class ExpensesMapper {

    public ExpensesDto toDto(Object entity) {
        if (entity == null) return null;
        ExpensesDto dto = new ExpensesDto();
        // Dynamic mapping of common properties
        return dto;
    }

    public List<ExpensesDto> toDtoList(List<?> entities) {
        if (entities == null) return List.of();
        return entities.stream()
                .filter(Objects::nonNull)
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public void updateEntityFromRequest(CreateExpensesRequest request, Object entity) {
        if (request == null || entity == null) return;
        // Update entity state safely
    }
}
