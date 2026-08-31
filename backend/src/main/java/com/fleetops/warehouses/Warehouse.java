package com.fleetops.warehouses;
import com.fleetops.common.TenantAwareEntity;
import jakarta.persistence.*;
import java.util.UUID;

@Entity
@Table(name = "warehouses")
public class Warehouse extends TenantAwareEntity {
    @Column(name = "name", nullable = false)
    private String name;
    @Column(name = "code", nullable = false)
    private String code;
    @Column(name = "manager_user_id")
    private UUID managerUserId;
    @Column(name = "address_line1", nullable = false)
    private String addressLine1;
    @Column(name = "city", nullable = false)
    private String city;
    @Column(name = "state", nullable = false)
    private String state;
    @Column(name = "postal_code", nullable = false)
    private String postalCode;
    @Column(name = "total_capacity_sqm", nullable = false)
    private double totalCapacitySqm = 5000.0;
    @Column(name = "status", nullable = false)
    private String status = "ACTIVE";

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    public UUID getManagerUserId() { return managerUserId; }
    public void setManagerUserId(UUID managerUserId) { this.managerUserId = managerUserId; }
    public String getAddressLine1() { return addressLine1; }
    public void setAddressLine1(String addressLine1) { this.addressLine1 = addressLine1; }
    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }
    public String getState() { return state; }
    public void setState(String state) { this.state = state; }
    public String getPostalCode() { return postalCode; }
    public void setPostalCode(String postalCode) { this.postalCode = postalCode; }
    public double getTotalCapacitySqm() { return totalCapacitySqm; }
    public void setTotalCapacitySqm(double totalCapacitySqm) { this.totalCapacitySqm = totalCapacitySqm; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
