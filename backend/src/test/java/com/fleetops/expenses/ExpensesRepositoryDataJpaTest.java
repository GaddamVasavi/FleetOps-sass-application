package com.fleetops.expenses;

import com.fleetops.expenses.criteria.ExpensesCriteria;
import com.fleetops.expenses.query.ExpensesQuerySpec;
import org.junit.jupiter.api.Test;
import org.springframework.data.jpa.domain.Specification;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class ExpensesRepositoryDataJpaTest {

    @Test
    void testQuerySpecBuildsValidSpecification() {
        ExpensesCriteria criteria = new ExpensesCriteria();
        criteria.setTenantId(UUID.randomUUID());
        criteria.setStatus("ACTIVE");
        criteria.setSearchKeyword("Freight");

        Specification<?> spec = ExpensesQuerySpec.buildSpecification(criteria);
        assertNotNull(spec);
    }
}
