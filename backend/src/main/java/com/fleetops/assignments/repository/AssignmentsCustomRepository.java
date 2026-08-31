package com.fleetops.assignments.repository;

import com.fleetops.assignments.criteria.AssignmentsCriteria;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.Map;
import java.util.UUID;

public interface AssignmentsCustomRepository {
    Page<?> findByCriteria(AssignmentsCriteria criteria, Pageable pageable);
    Map<String, Object> aggregateStatistics(UUID tenantId);
}
