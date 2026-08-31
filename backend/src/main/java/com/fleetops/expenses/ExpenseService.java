package com.fleetops.expenses;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.UUID;

public interface ExpenseService {
    Expense submitExpense(Expense expense);
    Page<Expense> getExpenses(UUID tenantId, Pageable pageable);
    Expense updateStatus(UUID id, String status);
}
