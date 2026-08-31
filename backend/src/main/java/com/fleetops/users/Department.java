package com.fleetops.users;
import com.fleetops.common.TenantAwareEntity;
import jakarta.persistence.*;

@Entity
@Table(name = "departments")
public class Department extends TenantAwareEntity {
    @Column(name = "name", nullable = false)
    private String name;
    @Column(name = "code")
    private String code;
    @Column(name = "description")
    private String description;

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
}
