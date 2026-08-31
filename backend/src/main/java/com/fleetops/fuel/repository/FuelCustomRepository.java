package com.fleetops.fuel.repository;

import com.fleetops.fuel.criteria.FuelCriteria;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.Map;
import java.util.UUID;

public interface FuelCustomRepository {
    Page<?> findByCriteria(FuelCriteria criteria, Pageable pageable);
    Map<String, Object> aggregateStatistics(UUID tenantId);
}
