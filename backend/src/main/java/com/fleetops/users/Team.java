package com.fleetops.users;
import com.fleetops.common.TenantAwareEntity;
import jakarta.persistence.*;
import java.util.UUID;

@Entity
@Table(name = "teams")
public class Team extends TenantAwareEntity {
    @Column(name = "department_id")
    private UUID departmentId;
    @Column(name = "name", nullable = false)
    private String name;
    @Column(name = "code")
    private String code;
    @Column(name = "description")
    private String description;
    @Column(name = "leader_user_id")
    private UUID leaderUserId;

    public UUID getDepartmentId() { return departmentId; }
    public void setDepartmentId(UUID departmentId) { this.departmentId = departmentId; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public UUID getLeaderUserId() { return leaderUserId; }
    public void setLeaderUserId(UUID leaderUserId) { this.leaderUserId = leaderUserId; }
}
