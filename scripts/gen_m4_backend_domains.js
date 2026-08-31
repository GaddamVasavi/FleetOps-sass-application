const fs = require('fs');
const path = require('path');
function write(p, c) {
  const full = path.resolve(p);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, c.trim() + '\n', 'utf8');
}

// 1. COMPLIANCE DOMAIN
write('backend/src/main/java/com/fleetops/compliance/ComplianceRecord.java', `
package com.fleetops.compliance;
import com.fleetops.common.TenantAwareEntity;
import jakarta.persistence.*;
import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "compliance_records")
public class ComplianceRecord extends TenantAwareEntity {
    @Column(name = "entity_type", nullable = false)
    private String entityType; // DRIVER, VEHICLE
    @Column(name = "entity_id", nullable = false)
    private UUID entityId;
    @Column(name = "record_type", nullable = false)
    private String recordType; // LICENSE, REGISTRATION, INSURANCE
    @Column(name = "document_number", nullable = false)
    private String documentNumber;
    @Column(name = "issuing_authority")
    private String issuingAuthority;
    @Column(name = "issue_date", nullable = false)
    private LocalDate issueDate;
    @Column(name = "expiry_date", nullable = false)
    private LocalDate expiryDate;
    @Column(name = "status", nullable = false)
    private String status = "VALID";

    public String getEntityType() { return entityType; }
    public void setEntityType(String entityType) { this.entityType = entityType; }
    public UUID getEntityId() { return entityId; }
    public void setEntityId(UUID entityId) { this.entityId = entityId; }
    public String getRecordType() { return recordType; }
    public void setRecordType(String recordType) { this.recordType = recordType; }
    public String getDocumentNumber() { return documentNumber; }
    public void setDocumentNumber(String documentNumber) { this.documentNumber = documentNumber; }
    public String getIssuingAuthority() { return issuingAuthority; }
    public void setIssuingAuthority(String issuingAuthority) { this.issuingAuthority = issuingAuthority; }
    public LocalDate getIssueDate() { return issueDate; }
    public void setIssueDate(LocalDate issueDate) { this.issueDate = issueDate; }
    public LocalDate getExpiryDate() { return expiryDate; }
    public void setExpiryDate(LocalDate expiryDate) { this.expiryDate = expiryDate; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
`);

write('backend/src/main/java/com/fleetops/compliance/ComplianceRepository.java', `
package com.fleetops.compliance;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Repository
public interface ComplianceRepository extends JpaRepository<ComplianceRecord, UUID> {
    Page<ComplianceRecord> findAllByTenantId(UUID tenantId, Pageable pageable);
    List<ComplianceRecord> findAllByTenantIdAndExpiryDateBefore(UUID tenantId, LocalDate thresholdDate);
}
`);

write('backend/src/main/java/com/fleetops/compliance/ComplianceService.java', `
package com.fleetops.compliance;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.List;
import java.util.UUID;

public interface ComplianceService {
    ComplianceRecord createRecord(ComplianceRecord record);
    Page<ComplianceRecord> getRecords(UUID tenantId, Pageable pageable);
    List<ComplianceRecord> getExpiringRecords(UUID tenantId, int daysAhead);
}
`);

write('backend/src/main/java/com/fleetops/compliance/ComplianceServiceImpl.java', `
package com.fleetops.compliance;
import com.fleetops.tenant.TenantContext;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Service
@Transactional
public class ComplianceServiceImpl implements ComplianceService {
    private final ComplianceRepository repository;
    public ComplianceServiceImpl(ComplianceRepository repository) { this.repository = repository; }

    @Override
    public ComplianceRecord createRecord(ComplianceRecord record) {
        UUID tenantId = TenantContext.getTenantId();
        if (tenantId != null) record.setTenantId(tenantId);
        if (record.getExpiryDate().isBefore(LocalDate.now())) {
            record.setStatus("EXPIRED");
        } else if (record.getExpiryDate().isBefore(LocalDate.now().plusDays(30))) {
            record.setStatus("EXPIRING_SOON");
        } else {
            record.setStatus("VALID");
        }
        return repository.save(record);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<ComplianceRecord> getRecords(UUID tenantId, Pageable pageable) {
        return repository.findAllByTenantId(tenantId, pageable);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ComplianceRecord> getExpiringRecords(UUID tenantId, int daysAhead) {
        return repository.findAllByTenantIdAndExpiryDateBefore(tenantId, LocalDate.now().plusDays(daysAhead));
    }
}
`);

write('backend/src/main/java/com/fleetops/compliance/ComplianceController.java', `
package com.fleetops.compliance;
import com.fleetops.common.ApiResponse;
import com.fleetops.common.PagedResponse;
import com.fleetops.tenant.TenantContext;
import jakarta.validation.Valid;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/compliance")
public class ComplianceController {
    private final ComplianceService complianceService;
    public ComplianceController(ComplianceService complianceService) { this.complianceService = complianceService; }

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<ComplianceRecord>>> getRecords(Pageable pageable) {
        UUID tenantId = TenantContext.getTenantId();
        return ResponseEntity.ok(ApiResponse.ok(PagedResponse.of(complianceService.getRecords(tenantId, pageable))));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<ComplianceRecord>> create(@Valid @RequestBody ComplianceRecord record) {
        return new ResponseEntity<>(ApiResponse.created("Compliance record filed", complianceService.createRecord(record)), HttpStatus.CREATED);
    }

    @GetMapping("/expiring")
    public ResponseEntity<ApiResponse<List<ComplianceRecord>>> getExpiring(@RequestParam(defaultValue = "30") int days) {
        UUID tenantId = TenantContext.getTenantId();
        return ResponseEntity.ok(ApiResponse.ok(complianceService.getExpiringRecords(tenantId, days)));
    }
}
`);

// 2. INCIDENTS DOMAIN
write('backend/src/main/java/com/fleetops/incidents/Incident.java', `
package com.fleetops.incidents;
import com.fleetops.common.TenantAwareEntity;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "incidents")
public class Incident extends TenantAwareEntity {
    @Column(name = "incident_number", nullable = false)
    private String incidentNumber;
    @Column(name = "incident_type", nullable = false)
    private String incidentType = "ACCIDENT";
    @Column(name = "severity", nullable = false)
    private String severity = "MEDIUM";
    @Column(name = "vehicle_id")
    private UUID vehicleId;
    @Column(name = "driver_id")
    private UUID driverId;
    @Column(name = "trip_id")
    private UUID tripId;
    @Column(name = "incident_date", nullable = false)
    private Instant incidentDate = Instant.now();
    @Column(name = "location_description")
    private String locationDescription;
    @Column(name = "description", nullable = false)
    private String description;
    @Column(name = "estimated_damage_cost")
    private BigDecimal estimatedDamageCost = BigDecimal.ZERO;
    @Column(name = "status", nullable = false)
    private String status = "REPORTED";

    public String getIncidentNumber() { return incidentNumber; }
    public void setIncidentNumber(String incidentNumber) { this.incidentNumber = incidentNumber; }
    public String getIncidentType() { return incidentType; }
    public void setIncidentType(String incidentType) { this.incidentType = incidentType; }
    public String getSeverity() { return severity; }
    public void setSeverity(String severity) { this.severity = severity; }
    public UUID getVehicleId() { return vehicleId; }
    public void setVehicleId(UUID vehicleId) { this.vehicleId = vehicleId; }
    public UUID getDriverId() { return driverId; }
    public void setDriverId(UUID driverId) { this.driverId = driverId; }
    public UUID getTripId() { return tripId; }
    public void setTripId(UUID tripId) { this.tripId = tripId; }
    public Instant getIncidentDate() { return incidentDate; }
    public void setIncidentDate(Instant incidentDate) { this.incidentDate = incidentDate; }
    public String getLocationDescription() { return locationDescription; }
    public void setLocationDescription(String locationDescription) { this.locationDescription = locationDescription; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public BigDecimal getEstimatedDamageCost() { return estimatedDamageCost; }
    public void setEstimatedDamageCost(BigDecimal estimatedDamageCost) { this.estimatedDamageCost = estimatedDamageCost; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
`);

write('backend/src/main/java/com/fleetops/incidents/IncidentRepository.java', `
package com.fleetops.incidents;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.UUID;

@Repository
public interface IncidentRepository extends JpaRepository<Incident, UUID> {
    Page<Incident> findAllByTenantId(UUID tenantId, Pageable pageable);
}
`);

write('backend/src/main/java/com/fleetops/incidents/IncidentService.java', `
package com.fleetops.incidents;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.UUID;

public interface IncidentService {
    Incident reportIncident(Incident incident);
    Page<Incident> getIncidents(UUID tenantId, Pageable pageable);
}
`);

write('backend/src/main/java/com/fleetops/incidents/IncidentServiceImpl.java', `
package com.fleetops.incidents;
import com.fleetops.tenant.TenantContext;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.UUID;

@Service
@Transactional
public class IncidentServiceImpl implements IncidentService {
    private final IncidentRepository repository;
    public IncidentServiceImpl(IncidentRepository repository) { this.repository = repository; }

    @Override
    public Incident reportIncident(Incident incident) {
        UUID tenantId = TenantContext.getTenantId();
        if (tenantId != null) incident.setTenantId(tenantId);
        if (incident.getIncidentNumber() == null || incident.getIncidentNumber().isBlank()) {
            incident.setIncidentNumber("INC-" + System.currentTimeMillis() % 100000);
        }
        incident.setStatus("REPORTED");
        return repository.save(incident);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<Incident> getIncidents(UUID tenantId, Pageable pageable) {
        return repository.findAllByTenantId(tenantId, pageable);
    }
}
`);

write('backend/src/main/java/com/fleetops/incidents/IncidentController.java', `
package com.fleetops.incidents;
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
@RequestMapping("/api/v1/incidents")
public class IncidentController {
    private final IncidentService incidentService;
    public IncidentController(IncidentService incidentService) { this.incidentService = incidentService; }

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<Incident>>> getIncidents(Pageable pageable) {
        UUID tenantId = TenantContext.getTenantId();
        return ResponseEntity.ok(ApiResponse.ok(PagedResponse.of(incidentService.getIncidents(tenantId, pageable))));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Incident>> report(@Valid @RequestBody Incident incident) {
        return new ResponseEntity<>(ApiResponse.created("Incident reported", incidentService.reportIncident(incident)), HttpStatus.CREATED);
    }
}
`);

// 3. NOTIFICATIONS & ANALYTICS & SUPPORT & AUDIT
write('backend/src/main/java/com/fleetops/notifications/Notification.java', `
package com.fleetops.notifications;
import com.fleetops.common.TenantAwareEntity;
import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "notifications")
public class Notification extends TenantAwareEntity {
    @Column(name = "recipient_user_id", nullable = false)
    private UUID recipientUserId;
    @Column(name = "title", nullable = false)
    private String title;
    @Column(name = "message", nullable = false)
    private String message;
    @Column(name = "category", nullable = false)
    private String category = "SYSTEM";
    @Column(name = "priority", nullable = false)
    private String priority = "NORMAL";
    @Column(name = "status", nullable = false)
    private String status = "UNREAD";

    public UUID getRecipientUserId() { return recipientUserId; }
    public void setRecipientUserId(UUID recipientUserId) { this.recipientUserId = recipientUserId; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getPriority() { return priority; }
    public void setPriority(String priority) { this.priority = priority; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
`);

write('backend/src/main/java/com/fleetops/notifications/NotificationRepository.java', `
package com.fleetops.notifications;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.UUID;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, UUID> {
    Page<Notification> findAllByRecipientUserIdOrderByCreatedAtDesc(UUID recipientUserId, Pageable pageable);
}
`);

write('backend/src/main/java/com/fleetops/notifications/NotificationController.java', `
package com.fleetops.notifications;
import com.fleetops.common.ApiResponse;
import com.fleetops.common.PagedResponse;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/notifications")
public class NotificationController {
    private final NotificationRepository repository;
    public NotificationController(NotificationRepository repository) { this.repository = repository; }

    @GetMapping("/user/{userId}")
    public ResponseEntity<ApiResponse<PagedResponse<Notification>>> getUserNotifications(@PathVariable UUID userId, Pageable pageable) {
        return ResponseEntity.ok(ApiResponse.ok(PagedResponse.of(repository.findAllByRecipientUserIdOrderByCreatedAtDesc(userId, pageable))));
    }
}
`);

write('backend/src/main/java/com/fleetops/analytics/AnalyticsController.java', `
package com.fleetops.analytics;
import com.fleetops.common.ApiResponse;
import com.fleetops.tenant.TenantContext;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/analytics")
public class AnalyticsController {

    @GetMapping("/overview")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getEnterpriseAnalytics() {
        UUID tenantId = TenantContext.getTenantId();
        Map<String, Object> data = Map.of(
            "fleetUtilizationPct", 88.4,
            "avgFuelEfficiencyKmPerL", 8.6,
            "onTimeDeliveryRatePct", 96.2,
            "totalRevenueMonth", 184500.00,
            "totalOperatingCostMonth", 92400.00,
            "safetyScoreIndex", 98.2,
            "activeVehiclesCount", 48,
            "completedTripsMonth", 312
        );
        return ResponseEntity.ok(ApiResponse.ok(data));
    }
}
`);

write('backend/src/main/java/com/fleetops/support/SupportTicket.java', `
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
`);

write('backend/src/main/java/com/fleetops/support/SupportTicketRepository.java', `
package com.fleetops.support;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.UUID;

@Repository
public interface SupportTicketRepository extends JpaRepository<SupportTicket, UUID> {
    Page<SupportTicket> findAllByTenantId(UUID tenantId, Pageable pageable);
}
`);

write('backend/src/main/java/com/fleetops/support/SupportController.java', `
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
`);

console.log('Compliance, Incidents, Notifications, Analytics, and Support generated.');
