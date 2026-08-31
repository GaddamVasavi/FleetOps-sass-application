package com.fleetops.expenses;
import com.fleetops.common.ApiResponse;
import com.fleetops.common.PagedResponse;
import com.fleetops.tenant.TenantContext;
import jakarta.validation.Valid;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/expenses")
public class ExpenseController {
    private final ExpenseService expenseService;
    public ExpenseController(ExpenseService expenseService) { this.expenseService = expenseService; }

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<Expense>>> getExpenses(Pageable pageable) {
        UUID tenantId = TenantContext.getTenantId();
        return ResponseEntity.ok(ApiResponse.ok(PagedResponse.of(expenseService.getExpenses(tenantId, pageable))));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Expense>> submit(@Valid @RequestBody Expense expense) {
        return new ResponseEntity<>(ApiResponse.created("Expense submitted", expenseService.submitExpense(expense)), HttpStatus.CREATED);
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ApiResponse<Expense>> updateStatus(@PathVariable UUID id, @RequestParam String status) {
        return ResponseEntity.ok(ApiResponse.ok("Expense status updated", expenseService.updateStatus(id, status)));
    }
}
