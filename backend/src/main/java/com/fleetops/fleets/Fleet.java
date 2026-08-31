package com.fleetops.fleets;
import com.fleetops.common.TenantAwareEntity;
import jakarta.persistence.*;
import java.util.UUID;

@Entity
@Table(name = "fleets")
public class Fleet extends TenantAwareEntity {
    @Column(name = "name", nullable = false)
    private String name;
    @Column(name = "code", nullable = false)
    private String code;
    @Column(name = "description", length = 500)
    private String description;
    @Enumerated(EnumType.STRING)
    @Column(name = "fleet_type", nullable = false)
    private FleetType fleetType = FleetType.GENERAL;
    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false)
    private FleetStatus status = FleetStatus.ACTIVE;
    @Column(name = "manager_user_id")
    private UUID managerUserId;
    @Column(name = "operating_region")
    private String operatingRegion;
    @Column(name = "color_code", length = 20)
    private String colorCode = "#3B82F6";

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public FleetType getFleetType() { return fleetType; }
    public void setFleetType(FleetType fleetType) { this.fleetType = fleetType; }
    public FleetStatus getStatus() { return status; }
    public void setStatus(FleetStatus status) { this.status = status; }
    public UUID getManagerUserId() { return managerUserId; }
    public void setManagerUserId(UUID managerUserId) { this.managerUserId = managerUserId; }
    public String getOperatingRegion() { return operatingRegion; }
    public void setOperatingRegion(String operatingRegion) { this.operatingRegion = operatingRegion; }
    public String getColorCode() { return colorCode; }
    public void setColorCode(String colorCode) { this.colorCode = colorCode; }
}
