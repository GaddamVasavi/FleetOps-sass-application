package com.fleetops.maintenance;
import com.fleetops.common.TenantAwareEntity;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "maintenance_work_orders")
public class MaintenanceWorkOrder extends TenantAwareEntity {
    @Column(name = "work_order_number", nullable = false)
    private String workOrderNumber;
    @Column(name = "vehicle_id", nullable = false)
    private UUID vehicleId;
    @Column(name = "maintenance_type", nullable = false)
    private String maintenanceType = "PREVENTIVE";
    @Column(name = "status", nullable = false)
    private String status = "OPEN";
    @Column(name = "priority", nullable = false)
    private String priority = "MEDIUM";
    @Column(name = "scheduled_date", nullable = false)
    private LocalDate scheduledDate;
    @Column(name = "completed_date")
    private LocalDate completedDate;
    @Column(name = "labor_cost", nullable = false)
    private BigDecimal laborCost = BigDecimal.ZERO;
    @Column(name = "parts_cost", nullable = false)
    private BigDecimal partsCost = BigDecimal.ZERO;
    @Column(name = "total_cost", nullable = false)
    private BigDecimal totalCost = BigDecimal.ZERO;
    @Column(name = "downtime_hours", nullable = false)
    private double downtimeHours = 0.0;
    @Column(name = "description", nullable = false)
    private String description;

    public String getWorkOrderNumber() { return workOrderNumber; }
    public void setWorkOrderNumber(String workOrderNumber) { this.workOrderNumber = workOrderNumber; }
    public UUID getVehicleId() { return vehicleId; }
    public void setVehicleId(UUID vehicleId) { this.vehicleId = vehicleId; }
    public String getMaintenanceType() { return maintenanceType; }
    public void setMaintenanceType(String maintenanceType) { this.maintenanceType = maintenanceType; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public String getPriority() { return priority; }
    public void setPriority(String priority) { this.priority = priority; }
    public LocalDate getScheduledDate() { return scheduledDate; }
    public void setScheduledDate(LocalDate scheduledDate) { this.scheduledDate = scheduledDate; }
    public LocalDate getCompletedDate() { return completedDate; }
    public void setCompletedDate(LocalDate completedDate) { this.completedDate = completedDate; }
    public BigDecimal getLaborCost() { return laborCost; }
    public void setLaborCost(BigDecimal laborCost) { this.laborCost = laborCost; }
    public BigDecimal getPartsCost() { return partsCost; }
    public void setPartsCost(BigDecimal partsCost) { this.partsCost = partsCost; }
    public BigDecimal getTotalCost() { return totalCost; }
    public void setTotalCost(BigDecimal totalCost) { this.totalCost = totalCost; }
    public double getDowntimeHours() { return downtimeHours; }
    public void setDowntimeHours(double downtimeHours) { this.downtimeHours = downtimeHours; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
}
