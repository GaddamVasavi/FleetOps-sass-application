package com.fleetops.support;
import com.fleetops.common.TenantAwareEntity;
import jakarta.persistence.*;
import java.util.UUID;

@Entity
@Table(name = "support_tickets")
public class SupportTicket extends TenantAwareEntity {
    @Column(name = "ticket_number", nullable = false)
    private String ticketNumber;
    @Column(name = "customer_id")
    private UUID customerId;
    @Column(name = "category", nullable = false)
    private String category = "GENERAL";
    @Column(name = "priority", nullable = false)
    private String priority = "MEDIUM";
    @Column(name = "status", nullable = false)
    private String status = "OPEN";
    @Column(name = "subject", nullable = false)
    private String subject;
    @Column(name = "description", nullable = false)
    private String description;

    public String getTicketNumber() { return ticketNumber; }
    public void setTicketNumber(String ticketNumber) { this.ticketNumber = ticketNumber; }
    public UUID getCustomerId() { return customerId; }
    public void setCustomerId(UUID customerId) { this.customerId = customerId; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getPriority() { return priority; }
    public void setPriority(String priority) { this.priority = priority; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public String getSubject() { return subject; }
    public void setSubject(String subject) { this.subject = subject; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
}
