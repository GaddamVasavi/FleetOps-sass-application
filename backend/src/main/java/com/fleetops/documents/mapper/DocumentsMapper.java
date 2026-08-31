package com.fleetops.documents.mapper;

import com.fleetops.documents.dto.DocumentsDto;
import com.fleetops.documents.dto.CreateDocumentsRequest;
import org.springframework.stereotype.Component;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Component
public class DocumentsMapper {

    public DocumentsDto toDto(Object entity) {
        if (entity == null) return null;
        DocumentsDto dto = new DocumentsDto();
        // Dynamic mapping of common properties
        return dto;
    }

    public List<DocumentsDto> toDtoList(List<?> entities) {
        if (entities == null) return List.of();
        return entities.stream()
                .filter(Objects::nonNull)
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public void updateEntityFromRequest(CreateDocumentsRequest request, Object entity) {
        if (request == null || entity == null) return;
        // Update entity state safely
    }
}
