package com.fleetops.documents.repository;

import com.fleetops.documents.criteria.DocumentsCriteria;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.Map;
import java.util.UUID;

public interface DocumentsCustomRepository {
    Page<?> findByCriteria(DocumentsCriteria criteria, Pageable pageable);
    Map<String, Object> aggregateStatistics(UUID tenantId);
}
