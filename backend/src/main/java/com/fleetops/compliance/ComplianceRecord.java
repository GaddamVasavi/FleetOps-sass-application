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
