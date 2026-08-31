package com.fleetops.billing;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class BillingServiceTest {

    @Mock private InvoiceRepository invoiceRepository;

    @InjectMocks
    private BillingServiceImpl billingService;

    @Test
    void testRecordPayment_UpdatesBalanceAndMarksPaid() {
        UUID invoiceId = UUID.randomUUID();
        Invoice invoice = new Invoice();
        invoice.setId(invoiceId);
        invoice.setTotalAmount(new BigDecimal("1000.00"));
        invoice.setPaidAmount(BigDecimal.ZERO);
        invoice.setBalanceAmount(new BigDecimal("1000.00"));
        invoice.setStatus("ISSUED");

        when(invoiceRepository.findById(invoiceId)).thenReturn(Optional.of(invoice));
        when(invoiceRepository.save(any(Invoice.class))).thenAnswer(i -> i.getArguments()[0]);

        Invoice updated = billingService.recordPayment(invoiceId, new BigDecimal("1000.00"));
        assertNotNull(updated);
        assertEquals(new BigDecimal("1000.00"), updated.getPaidAmount());
        assertEquals(BigDecimal.ZERO, updated.getBalanceAmount());
        assertEquals("PAID", updated.getStatus());
    }
}
