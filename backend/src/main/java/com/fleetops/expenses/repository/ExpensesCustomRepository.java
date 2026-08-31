package com.fleetops.expenses.repository;

import com.fleetops.expenses.criteria.ExpensesCriteria;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.Map;
import java.util.UUID;

public interface ExpensesCustomRepository {
    Page<?> findByCriteria(ExpensesCriteria criteria, Pageable pageable);
    Map<String, Object> aggregateStatistics(UUID tenantId);
}
