package com.fleetops.support;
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
@RequestMapping("/api/v1/support")
public class SupportController {
    private final SupportTicketRepository repository;
    public SupportController(SupportTicketRepository repository) { this.repository = repository; }

    @GetMapping("/tickets")
    public ResponseEntity<ApiResponse<PagedResponse<SupportTicket>>> getTickets(Pageable pageable) {
        UUID tenantId = TenantContext.getTenantId();
        return ResponseEntity.ok(ApiResponse.ok(PagedResponse.of(repository.findAllByTenantId(tenantId, pageable))));
    }

    @PostMapping("/tickets")
    public ResponseEntity<ApiResponse<SupportTicket>> createTicket(@Valid @RequestBody SupportTicket ticket) {
        UUID tenantId = TenantContext.getTenantId();
        if (tenantId != null) ticket.setTenantId(tenantId);
        if (ticket.getTicketNumber() == null || ticket.getTicketNumber().isBlank()) {
            ticket.setTicketNumber("TCK-" + System.currentTimeMillis() % 100000);
        }
        ticket.setStatus("OPEN");
        return new ResponseEntity<>(ApiResponse.created("Ticket created", repository.save(ticket)), HttpStatus.CREATED);
    }
}
