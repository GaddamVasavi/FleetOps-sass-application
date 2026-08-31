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
