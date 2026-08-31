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
