package com.fleetops.users;
import com.fleetops.common.BaseEntity;
import jakarta.persistence.*;

@Entity
@Table(name = "permissions")
public class Permission extends BaseEntity {
    @Column(name = "name", nullable = false)
    private String name;
    @Column(name = "code", nullable = false, unique = true)
    private String code;
    @Column(name = "module", nullable = false)
    private String module;
    @Column(name = "description")
    private String description;

    public Permission() {}
    public Permission(String name, String code, String module, String description) {
        this.name = name; this.code = code; this.module = module; this.description = description;
    }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    public String getModule() { return module; }
    public void setModule(String module) { this.module = module; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
}
