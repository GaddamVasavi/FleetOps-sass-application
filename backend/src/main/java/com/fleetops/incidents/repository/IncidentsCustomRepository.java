package com.fleetops.incidents.repository;

import com.fleetops.incidents.criteria.IncidentsCriteria;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.Map;
import java.util.UUID;

public interface IncidentsCustomRepository {
    Page<?> findByCriteria(IncidentsCriteria criteria, Pageable pageable);
    Map<String, Object> aggregateStatistics(UUID tenantId);
}
