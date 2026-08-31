package com.fleetops.auth;
import com.fleetops.users.User;
import com.fleetops.users.UserStatus;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import java.time.Instant;
import java.util.Collection;
import java.util.HashSet;
import java.util.Set;
import java.util.UUID;

public class UserPrincipal implements UserDetails {
    private final UUID id;
    private final UUID tenantId;
    private final String email;
    private final String username;
    private final String password;
    private final String fullName;
    private final UserStatus status;
    private final boolean mfaEnabled;
    private final Instant lockoutTime;
    private final Collection<? extends GrantedAuthority> authorities;

    public UserPrincipal(UUID id, UUID tenantId, String email, String username, String password,
                         String fullName, UserStatus status, boolean mfaEnabled, Instant lockoutTime,
                         Collection<? extends GrantedAuthority> authorities) {
        this.id = id;
        this.tenantId = tenantId;
        this.email = email;
        this.username = username;
        this.password = password;
        this.fullName = fullName;
        this.status = status;
        this.mfaEnabled = mfaEnabled;
        this.lockoutTime = lockoutTime;
        this.authorities = authorities;
    }

    public static UserPrincipal create(User user) {
        Set<GrantedAuthority> authorities = new HashSet<>();
        user.getRoles().forEach(role -> {
            authorities.add(new SimpleGrantedAuthority(role.getCode()));
            role.getPermissions().forEach(p -> authorities.add(new SimpleGrantedAuthority(p.getCode())));
        });
        return new UserPrincipal(
                user.getId(), user.getTenantId(), user.getEmail(), user.getUsername(), user.getPasswordHash(),
                user.getFullName(), user.getStatus(), user.isMfaEnabled(), user.getLockoutTime(), authorities
        );
    }

    public UUID getId() { return id; }
    public UUID getTenantId() { return tenantId; }
    public String getEmail() { return email; }
    public String getFullName() { return fullName; }
    public boolean isMfaEnabled() { return mfaEnabled; }
    @Override public Collection<? extends GrantedAuthority> getAuthorities() { return authorities; }
    @Override public String getPassword() { return password; }
    @Override public String getUsername() { return username; }
    @Override public boolean isAccountNonExpired() { return true; }
    @Override public boolean isAccountNonLocked() { return lockoutTime == null || lockoutTime.isBefore(Instant.now()); }
    @Override public boolean isCredentialsNonExpired() { return true; }
    @Override public boolean isEnabled() { return status == UserStatus.ACTIVE; }
}
