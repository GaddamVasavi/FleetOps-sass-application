package com.fleetops.billing;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.math.BigDecimal;
import java.util.UUID;

public interface BillingService {
    Invoice createInvoice(Invoice invoice);
    Page<Invoice> getInvoices(UUID tenantId, Pageable pageable);
    Invoice recordPayment(UUID invoiceId, BigDecimal paymentAmount);
}
