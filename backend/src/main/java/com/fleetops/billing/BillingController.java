package com.fleetops.billing;
import com.fleetops.common.ApiResponse;
import com.fleetops.common.PagedResponse;
import com.fleetops.tenant.TenantContext;
import jakarta.validation.Valid;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/billing")
public class BillingController {
    private final BillingService billingService;
    public BillingController(BillingService billingService) { this.billingService = billingService; }

    @GetMapping("/invoices")
    public ResponseEntity<ApiResponse<PagedResponse<Invoice>>> getInvoices(Pageable pageable) {
        UUID tenantId = TenantContext.getTenantId();
        return ResponseEntity.ok(ApiResponse.ok(PagedResponse.of(billingService.getInvoices(tenantId, pageable))));
    }

    @PostMapping("/invoices")
    public ResponseEntity<ApiResponse<Invoice>> createInvoice(@Valid @RequestBody Invoice invoice) {
        return new ResponseEntity<>(ApiResponse.created("Invoice generated", billingService.createInvoice(invoice)), HttpStatus.CREATED);
    }

    @PostMapping("/invoices/{id}/pay")
    public ResponseEntity<ApiResponse<Invoice>> pay(@PathVariable UUID id, @RequestParam BigDecimal amount) {
        return ResponseEntity.ok(ApiResponse.ok("Payment recorded", billingService.recordPayment(id, amount)));
    }
}
