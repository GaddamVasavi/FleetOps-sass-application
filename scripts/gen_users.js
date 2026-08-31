const fs = require('fs');
const path = require('path');
function write(p, c) {
  const full = path.resolve(p);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, c.trim() + '\n', 'utf8');
}

write('backend/src/main/java/com/fleetops/users/RoleName.java', `
package com.fleetops.users;
public enum RoleName {
    ROLE_SUPER_ADMIN, ROLE_TENANT_ADMIN, ROLE_FLEET_MANAGER, ROLE_DISPATCHER,
    ROLE_LOGISTICS_MANAGER, ROLE_DRIVER, ROLE_WAREHOUSE_MANAGER, ROLE_MAINTENANCE_MANAGER,
    ROLE_FINANCE_MANAGER, ROLE_COMPLIANCE_OFFICER, ROLE_SUPPORT_AGENT, ROLE_ANALYST, ROLE_CUSTOMER
}
`);

write('backend/src/main/java/com/fleetops/users/UserStatus.java', `
package com.fleetops.users;
public enum UserStatus { ACTIVE, PENDING_VERIFICATION, SUSPENDED, INACTIVE, LOCKED }
`);

write('backend/src/main/java/com/fleetops/users/Permission.java', `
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
`);

write('backend/src/main/java/com/fleetops/users/Role.java', `
package com.fleetops.users;
import com.fleetops.common.TenantAwareEntity;
import jakarta.persistence.*;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "roles")
public class Role extends TenantAwareEntity {
    @Column(name = "name", nullable = false)
    private String name;
    @Column(name = "code", nullable = false)
    private String code;
    @Column(name = "description")
    private String description;
    @Column(name = "is_system_role", nullable = false)
    private boolean systemRole = false;
    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(name = "role_permissions", joinColumns = @JoinColumn(name = "role_id"), inverseJoinColumns = @JoinColumn(name = "permission_id"))
    private Set<Permission> permissions = new HashSet<>();

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public boolean isSystemRole() { return systemRole; }
    public void setSystemRole(boolean systemRole) { this.systemRole = systemRole; }
    public Set<Permission> getPermissions() { return permissions; }
    public void setPermissions(Set<Permission> permissions) { this.permissions = permissions; }
}
`);

console.log('Users entities written');
