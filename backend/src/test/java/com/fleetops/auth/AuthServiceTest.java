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
