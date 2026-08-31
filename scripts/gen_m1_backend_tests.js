const fs = require('fs');
const path = require('path');
function write(p, c) {
  const full = path.resolve(p);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, c.trim() + '\n', 'utf8');
}

write('backend/src/test/java/com/fleetops/auth/AuthServiceTest.java', `
package com.fleetops.auth;

import com.fleetops.auth.dto.AuthResponse;
import com.fleetops.auth.dto.RegisterRequest;
import com.fleetops.tenant.Tenant;
import com.fleetops.tenant.TenantService;
import com.fleetops.users.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock private AuthenticationManager authenticationManager;
    @Mock private JwtTokenProvider tokenProvider;
    @Mock private UserRepository userRepository;
    @Mock private RoleRepository roleRepository;
    @Mock private TenantService tenantService;
    @Mock private PasswordEncoder passwordEncoder;

    @InjectMocks
    private AuthServiceImpl authService;

    private RegisterRequest registerRequest;
    private Tenant tenant;
    private User user;

    @BeforeEach
    void setUp() {
        registerRequest = new RegisterRequest();
        registerRequest.setOrganizationName("Acme Logistics");
        registerRequest.setSlug("acme-logistics");
        registerRequest.setFirstName("John");
        registerRequest.setLastName("Doe");
        registerRequest.setEmail("john@acme.com");
        registerRequest.setUsername("johndoe");
        registerRequest.setPassword("securePassword123!");

        tenant = new Tenant();
        tenant.setId(UUID.randomUUID());
        tenant.setName(registerRequest.getOrganizationName());
        tenant.setSlug(registerRequest.getSlug());

        user = new User();
        user.setId(UUID.randomUUID());
        user.setTenantId(tenant.getId());
        user.setEmail(registerRequest.getEmail());
        user.setUsername(registerRequest.getUsername());
    }

    @Test
    void testRegister_Success() {
        when(tenantService.registerTenant(any(Tenant.class))).thenReturn(tenant);
        when(passwordEncoder.encode(anyString())).thenReturn("hashedPassword");
        when(roleRepository.findByCode(RoleName.ROLE_TENANT_ADMIN.name())).thenReturn(Optional.of(new Role()));
        when(userRepository.save(any(User.class))).thenReturn(user);
        when(tokenProvider.generateTokenFromUser(any(), any(), any(), any(), any())).thenReturn("mockJwtToken");

        AuthResponse response = authService.register(registerRequest);

        assertNotNull(response);
        assertEquals("mockJwtToken", response.getAccessToken());
        assertEquals(user.getId(), response.getUserId());
        assertEquals(tenant.getId(), response.getTenantId());
        verify(tenantService, times(1)).registerTenant(any(Tenant.class));
        verify(userRepository, times(1)).save(any(User.class));
    }
}
`);

write('backend/src/test/java/com/fleetops/tenant/TenantServiceTest.java', `
package com.fleetops.tenant;

import com.fleetops.common.Exceptions;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class TenantServiceTest {

    @Mock private TenantRepository tenantRepository;
    @Mock private TenantSettingsRepository settingsRepository;

    @InjectMocks
    private TenantServiceImpl tenantService;

    private Tenant tenant;
    private UUID tenantId;

    @BeforeEach
    void setUp() {
        tenantId = UUID.randomUUID();
        tenant = new Tenant();
        tenant.setId(tenantId);
        tenant.setName("Fast Freight Corp");
        tenant.setSlug("fast-freight");
        tenant.setBillingEmail("billing@fastfreight.com");
    }

    @Test
    void testRegisterTenant_Success() {
        when(tenantRepository.existsBySlug("fast-freight")).thenReturn(false);
        when(tenantRepository.save(any(Tenant.class))).thenReturn(tenant);
        when(settingsRepository.save(any(TenantSettings.class))).thenReturn(new TenantSettings());

        Tenant result = tenantService.registerTenant(tenant);

        assertNotNull(result);
        assertEquals("fast-freight", result.getSlug());
        assertEquals(TenantStatus.TRIAL, result.getStatus());
        verify(tenantRepository, times(1)).save(any(Tenant.class));
        verify(settingsRepository, times(1)).save(any(TenantSettings.class));
    }

    @Test
    void testRegisterTenant_DuplicateSlug_ThrowsConflict() {
        when(tenantRepository.existsBySlug("fast-freight")).thenReturn(true);

        assertThrows(Exceptions.ConflictException.class, () -> tenantService.registerTenant(tenant));
        verify(tenantRepository, never()).save(any(Tenant.class));
    }

    @Test
    void testGetTenantById_Success() {
        when(tenantRepository.findById(tenantId)).thenReturn(Optional.of(tenant));

        Tenant result = tenantService.getTenantById(tenantId);
        assertNotNull(result);
        assertEquals(tenantId, result.getId());
    }

    @Test
    void testGetTenantById_NotFound_ThrowsException() {
        when(tenantRepository.findById(tenantId)).thenReturn(Optional.empty());

        assertThrows(Exceptions.ResourceNotFoundException.class, () -> tenantService.getTenantById(tenantId));
    }
}
`);

write('backend/src/test/java/com/fleetops/users/UserServiceTest.java', `
package com.fleetops.users;

import com.fleetops.common.Exceptions;
import com.fleetops.tenant.TenantContext;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class UserServiceTest {

    @Mock private UserRepository userRepository;
    @Mock private PasswordEncoder passwordEncoder;

    @InjectMocks
    private UserServiceImpl userService;

    private User user;
    private UUID tenantId;

    @BeforeEach
    void setUp() {
        tenantId = UUID.randomUUID();
        TenantContext.setTenantId(tenantId);

        user = new User();
        user.setId(UUID.randomUUID());
        user.setTenantId(tenantId);
        user.setEmail("dispatcher@fleetops.io");
        user.setUsername("dispatcher1");
        user.setPasswordHash("plainPass123");
    }

    @Test
    void testCreateUser_Success() {
        when(userRepository.existsByTenantIdAndEmail(tenantId, "dispatcher@fleetops.io")).thenReturn(false);
        when(passwordEncoder.encode("plainPass123")).thenReturn("$2a$12$hashedPasswordValue");
        when(userRepository.save(any(User.class))).thenReturn(user);

        User created = userService.createUser(user);
        assertNotNull(created);
        verify(passwordEncoder, times(1)).encode("plainPass123");
        verify(userRepository, times(1)).save(any(User.class));
    }

    @Test
    void testCreateUser_DuplicateEmail_ThrowsConflict() {
        when(userRepository.existsByTenantIdAndEmail(tenantId, "dispatcher@fleetops.io")).thenReturn(true);

        assertThrows(Exceptions.ConflictException.class, () -> userService.createUser(user));
        verify(userRepository, never()).save(any(User.class));
    }
}
`);

console.log('M1 backend tests generated');
