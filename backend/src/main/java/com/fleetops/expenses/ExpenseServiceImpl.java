package com.fleetops.expenses;
import com.fleetops.common.Exceptions;
import com.fleetops.tenant.TenantContext;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.UUID;

@Service
@Transactional
public class ExpenseServiceImpl implements ExpenseService {
    private final ExpenseRepository repository;
    public ExpenseServiceImpl(ExpenseRepository repository) { this.repository = repository; }

    @Override
    public Expense submitExpense(Expense expense) {
        UUID tenantId = TenantContext.getTenantId();
        if (tenantId != null) expense.setTenantId(tenantId);
        if (expense.getExpenseNumber() == null || expense.getExpenseNumber().isBlank()) {
            expense.setExpenseNumber("EXP-" + System.currentTimeMillis() % 100000);
        }
        expense.setStatus("PENDING");
        return repository.save(expense);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<Expense> getExpenses(UUID tenantId, Pageable pageable) {
        return repository.findAllByTenantId(tenantId, pageable);
    }

    @Override
    public Expense updateStatus(UUID id, String status) {
        Expense expense = repository.findById(id)
                .orElseThrow(() -> new Exceptions.ResourceNotFoundException("Expense not found"));
        expense.setStatus(status);
        return repository.save(expense);
    }
}
