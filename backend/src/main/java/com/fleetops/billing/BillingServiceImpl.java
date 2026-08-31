package com.fleetops.billing;
import com.fleetops.common.Exceptions;
import com.fleetops.tenant.TenantContext;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.util.UUID;

@Service
@Transactional
public class BillingServiceImpl implements BillingService {
    private final InvoiceRepository invoiceRepository;
    public BillingServiceImpl(InvoiceRepository invoiceRepository) { this.invoiceRepository = invoiceRepository; }

    @Override
    public Invoice createInvoice(Invoice invoice) {
        UUID tenantId = TenantContext.getTenantId();
        if (tenantId != null) invoice.setTenantId(tenantId);
        if (invoice.getInvoiceNumber() == null || invoice.getInvoiceNumber().isBlank()) {
            invoice.setInvoiceNumber("INV-" + System.currentTimeMillis() % 1000000);
        }
        invoice.setTotalAmount(invoice.getSubtotal().add(invoice.getTaxAmount()));
        invoice.setBalanceAmount(invoice.getTotalAmount().subtract(invoice.getPaidAmount()));
        return invoiceRepository.save(invoice);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<Invoice> getInvoices(UUID tenantId, Pageable pageable) {
        return invoiceRepository.findAllByTenantId(tenantId, pageable);
    }

    @Override
    public Invoice recordPayment(UUID invoiceId, BigDecimal paymentAmount) {
        Invoice invoice = invoiceRepository.findById(invoiceId)
                .orElseThrow(() -> new Exceptions.ResourceNotFoundException("Invoice not found"));
        BigDecimal newPaid = invoice.getPaidAmount().add(paymentAmount);
        invoice.setPaidAmount(newPaid);
        invoice.setBalanceAmount(invoice.getTotalAmount().subtract(newPaid));
        if (invoice.getBalanceAmount().compareTo(BigDecimal.ZERO) <= 0) {
            invoice.setStatus("PAID");
        } else {
            invoice.setStatus("PARTIALLY_PAID");
        }
        return invoiceRepository.save(invoice);
    }
}
