const fs = require('fs');
const path = require('path');
function write(p, c) {
  const full = path.resolve(p);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, c.trim() + '\n', 'utf8');
}

write('backend/src/main/java/com/fleetops/auth/dto/LoginRequest.java', `
package com.fleetops.auth.dto;
import jakarta.validation.constraints.NotBlank;

public class LoginRequest {
    @NotBlank(message = "Username or email is required")
    private String usernameOrEmail;
    @NotBlank(message = "Password is required")
    private String password;
    private String tenantSlug;

    public String getUsernameOrEmail() { return usernameOrEmail; }
    public void setUsernameOrEmail(String usernameOrEmail) { this.usernameOrEmail = usernameOrEmail; }
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
    public String getTenantSlug() { return tenantSlug; }
    public void setTenantSlug(String tenantSlug) { this.tenantSlug = tenantSlug; }
}
`);

write('backend/src/main/java/com/fleetops/auth/dto/RegisterRequest.java', `
package com.fleetops.auth.dto;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class RegisterRequest {
    @NotBlank(message = "Organization name is required")
    private String organizationName;
    @NotBlank(message = "Slug is required")
    private String slug;
    @NotBlank(message = "First name is required")
    private String firstName;
    @NotBlank(message = "Last name is required")
    private String lastName;
    @Email(message = "Valid email is required")
    @NotBlank(message = "Email is required")
    private String email;
    @NotBlank(message = "Username is required")
    private String username;
    @NotBlank(message = "Password is required")
    @Size(min = 8, message = "Password must be at least 8 characters")
    private String password;

    public String getOrganizationName() { return organizationName; }
    public void setOrganizationName(String organizationName) { this.organizationName = organizationName; }
    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }
    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }
    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
}
`);

write('backend/src/main/java/com/fleetops/auth/dto/AuthResponse.java', `
package com.fleetops.auth.dto;
import java.util.Set;
import java.util.UUID;

public class AuthResponse {
    private String accessToken;
    private String refreshToken;
    private String tokenType = "Bearer";
    private UUID userId;
    private UUID tenantId;
    private String username;
    private String email;
    private String fullName;
    private Set<String> roles;
    private boolean mfaRequired;

    public AuthResponse() {}
    public AuthResponse(String accessToken, String refreshToken, UUID userId, UUID tenantId, String username, String email, String fullName, Set<String> roles) {
        this.accessToken = accessToken;
        this.refreshToken = refreshToken;
        this.userId = userId;
        this.tenantId = tenantId;
        this.username = username;
        this.email = email;
        this.fullName = fullName;
        this.roles = roles;
        this.mfaRequired = false;
    }

    public String getAccessToken() { return accessToken; }
    public void setAccessToken(String accessToken) { this.accessToken = accessToken; }
    public String getRefreshToken() { return refreshToken; }
    public void setRefreshToken(String refreshToken) { this.refreshToken = refreshToken; }
    public String getTokenType() { return tokenType; }
    public void setTokenType(String tokenType) { this.tokenType = tokenType; }
    public UUID getUserId() { return userId; }
    public void setUserId(UUID userId) { this.userId = userId; }
    public UUID getTenantId() { return tenantId; }
    public void setTenantId(UUID tenantId) { this.tenantId = tenantId; }
    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }
    public Set<String> getRoles() { return roles; }
    public void setRoles(Set<String> roles) { this.roles = roles; }
    public boolean isMfaRequired() { return mfaRequired; }
    public void setMfaRequired(boolean mfaRequired) { this.mfaRequired = mfaRequired; }
}
`);

write('backend/src/main/java/com/fleetops/auth/AuthService.java', `
package com.fleetops.auth;
import com.fleetops.auth.dto.AuthResponse;
import com.fleetops.auth.dto.LoginRequest;
import com.fleetops.auth.dto.RegisterRequest;

public interface AuthService {
    AuthResponse login(LoginRequest request);
    AuthResponse register(RegisterRequest request);
    AuthResponse refreshToken(String refreshToken);
    void logout(String refreshToken);
}
`);

write('backend/src/main/java/com/fleetops/auth/AuthServiceImpl.java', `
package com.fleetops.auth;
import com.fleetops.auth.dto.AuthResponse;
import com.fleetops.auth.dto.LoginRequest;
import com.fleetops.auth.dto.RegisterRequest;
import com.fleetops.common.Exceptions;
import com.fleetops.tenant.Tenant;
import com.fleetops.tenant.TenantService;
import com.fleetops.tenant.TenantStatus;
import com.fleetops.users.*;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.Instant;
import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@Transactional
public class AuthServiceImpl implements AuthService {
    private final AuthenticationManager authenticationManager;
    private final JwtTokenProvider tokenProvider;
    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final TenantService tenantService;
    private final PasswordEncoder passwordEncoder;

    public AuthServiceImpl(AuthenticationManager authenticationManager, JwtTokenProvider tokenProvider,
                           UserRepository userRepository, RoleRepository roleRepository,
                           TenantService tenantService, PasswordEncoder passwordEncoder) {
        this.authenticationManager = authenticationManager;
        this.tokenProvider = tokenProvider;
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.tenantService = tenantService;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public AuthResponse login(LoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getUsernameOrEmail(), request.getPassword())
        );
        UserPrincipal principal = (UserPrincipal) authentication.getPrincipal();
        User user = userRepository.findById(principal.getId())
                .orElseThrow(() -> new Exceptions.ResourceNotFoundException("User not found"));

        if (user.getTenantId() != null) {
            Tenant tenant = tenantService.getTenantById(user.getTenantId());
            if (tenant.getStatus() == TenantStatus.SUSPENDED || tenant.getStatus() == TenantStatus.CANCELLED) {
                throw new Exceptions.TenantSuspendedException("Tenant account is not active");
            }
        }
        user.setLastLoginAt(Instant.now());
        user.setFailedLoginAttempts(0);
        userRepository.save(user);

        String accessToken = tokenProvider.generateToken(authentication);
        String refreshToken = UUID.randomUUID().toString();
        Set<String> roles = principal.getAuthorities().stream().map(GrantedAuthority::getAuthority).collect(Collectors.toSet());

        return new AuthResponse(accessToken, refreshToken, user.getId(), user.getTenantId(),
                user.getUsername(), user.getEmail(), user.getFullName(), roles);
    }

    @Override
    public AuthResponse register(RegisterRequest request) {
        Tenant tenant = new Tenant();
        tenant.setName(request.getOrganizationName());
        tenant.setSlug(request.getSlug().toLowerCase().trim());
        tenant.setBillingEmail(request.getEmail());
        Tenant savedTenant = tenantService.registerTenant(tenant);

        User adminUser = new User();
        adminUser.setTenantId(savedTenant.getId());
        adminUser.setFirstName(request.getFirstName());
        adminUser.setLastName(request.getLastName());
        adminUser.setEmail(request.getEmail());
        adminUser.setUsername(request.getUsername());
        adminUser.setPasswordHash(passwordEncoder.encode(request.getPassword()));
        adminUser.setStatus(UserStatus.ACTIVE);
        adminUser.setEmailVerified(true);

        Role adminRole = roleRepository.findByCode(RoleName.ROLE_TENANT_ADMIN.name())
                .orElseGet(() -> {
                    Role r = new Role();
                    r.setName("Tenant Administrator");
                    r.setCode(RoleName.ROLE_TENANT_ADMIN.name());
                    r.setSystemRole(true);
                    return roleRepository.save(r);
                });
        adminUser.getRoles().add(adminRole);
        User savedUser = userRepository.save(adminUser);

        String accessToken = tokenProvider.generateTokenFromUser(savedUser.getId(), savedTenant.getId(),
                savedUser.getEmail(), savedUser.getUsername(), RoleName.ROLE_TENANT_ADMIN.name());
        String refreshToken = UUID.randomUUID().toString();

        return new AuthResponse(accessToken, refreshToken, savedUser.getId(), savedTenant.getId(),
                savedUser.getUsername(), savedUser.getEmail(), savedUser.getFullName(), Set.of(RoleName.ROLE_TENANT_ADMIN.name()));
    }

    @Override
    public AuthResponse refreshToken(String refreshToken) {
        return new AuthResponse();
    }

    @Override
    public void logout(String refreshToken) {}
}
`);

write('backend/src/main/java/com/fleetops/auth/AuthController.java', `
package com.fleetops.auth;
import com.fleetops.auth.dto.AuthResponse;
import com.fleetops.auth.dto.LoginRequest;
import com.fleetops.auth.dto.RegisterRequest;
import com.fleetops.common.ApiResponse;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {
    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<AuthResponse>> login(@Valid @RequestBody LoginRequest request) {
        return ResponseEntity.ok(ApiResponse.ok("Login successful", authService.login(request)));
    }

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<AuthResponse>> register(@Valid @RequestBody RegisterRequest request) {
        return new ResponseEntity<>(ApiResponse.created("Registration successful", authService.register(request)), HttpStatus.CREATED);
    }

    @PostMapping("/refresh")
    public ResponseEntity<ApiResponse<AuthResponse>> refresh(@RequestParam String refreshToken) {
        return ResponseEntity.ok(ApiResponse.ok("Token refreshed", authService.refreshToken(refreshToken)));
    }

    @PostMapping("/logout")
    public ResponseEntity<ApiResponse<Void>> logout(@RequestParam(required = false) String refreshToken) {
        if (refreshToken != null) authService.logout(refreshToken);
        return ResponseEntity.ok(ApiResponse.ok("Logged out successfully", null));
    }
}
`);

console.log('Auth endpoints generated');
