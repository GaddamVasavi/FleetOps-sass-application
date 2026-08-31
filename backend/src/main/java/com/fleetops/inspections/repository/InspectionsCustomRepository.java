package com.fleetops.inspections.repository;

import com.fleetops.inspections.criteria.InspectionsCriteria;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.Map;
import java.util.UUID;

public interface InspectionsCustomRepository {
    Page<?> findByCriteria(InspectionsCriteria criteria, Pageable pageable);
    Map<String, Object> aggregateStatistics(UUID tenantId);
}
